/*!
* countup.js 2.0.0
*
* Copyright 2017, Adrián Guerra Marrero http://agmstudio.io @AGMStudio_io
* Released under the MIT License
*
* Date: Oct 27, 2017
*/
(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define(factory);
  } else if (typeof exports === 'object') {
    module.exports = factory(require, exports, module);
  } else {
    root.CountUp = factory();
  }
}(this, function (require, exports, module) {
  'use strict';
  return function(target, startVal, endVal, decimals, duration, options) {

      var self = this;
      self.version = '2.0.0';

      // default options
      self.options = {
          useEasing: true, // toggle easing
          useGrouping: true, // 1,000,000 vs 1000000
          separator: ',', // character to use as a separator
          decimal: '.', // character to use as a decimal
          easingFn: easeOutExpo, // optional custom easing function, default is Robert Penner's easeOutExpo
          formattingFn: formatNumber, // optional custom formatting function, default is formatNumber above
          prefix: '', // optional text before the result
          suffix: '', // optional text after the result
          numerals: [] // optionally pass an array of custom numerals for 0-9
      };

      // extend default options with passed options object
      if (options && typeof options === 'object') {
          for (var key in self.options) {
              if (options.hasOwnProperty(key) && options[key] !== null) {
                  self.options[key] = options[key];
              }
          }
      }

      if (self.options.separator === '') { self.options.useGrouping = false; }
      if (!self.options.prefix) { self.options.prefix = ''; }
      if (!self.options.suffix) { self.options.suffix = ''; }

      self.d = (typeof target === 'string') ? document.getElementById(target) : target;
      if (!self.d) {
          console.error('[CountUp] target is null or undefined');
          return;
      }
      self.startVal = Number(startVal);
      self.endVal = Number(endVal);
      if (self.startVal === self.endVal) {
          console.error('[CountUp] startVal and endVal are the same - this may cause issues!');
      }
      self.countDown = (self.startVal > self.endVal);
      self.frameVal = self.startVal;
      self.decimals = Math.max(0, decimals || 0);
      self.dec = Math.pow(10, self.decimals);
      self.duration = Number(duration) * 1000 || 2000;
      self.count = count;
      self.pauseResume = pauseResume;
      self.reset = reset;
      self.update = update;

      // Robert Penner's easeOutExpo
      function easeOutExpo(t, b, c, d) {
          return c * (-Math.pow(2, -10 * t / d) + 1) * 1024 / 1023 + b;
      }

      function formatNumber(nStr) {
          nStr = nStr.toFixed(self.decimals);
          nStr += '';
          var x, x1, x2, rgx;
          x = nStr.split('.');
          x1 = x[0];
          x2 = x.length > 1 ? self.options.decimal + x[1] : '';
          rgx = /(\d+)(\d{3})/;
          if (self.options.useGrouping) {
              while (rgx.test(x1)) {
                  x1 = x1.replace(rgx, '$1' + self.options.separator + '$2');
              }
          }
          // optional numeral substitution
          if (self.options.numerals.length) {
              x1 = x1.replace(/[0-9]/g, function(w) {
                  return self.options.numerals[+w];
              })
              x2 = x2.replace(/[0-9]/g, function(w) {
                  return self.options.numerals[+w];
              })
          }
          return self.options.prefix + x1 + x2 + self.options.suffix;
      }

      function D(id) {
          return document.getElementById(id);
      }

      function count(timestamp) {

          if (!self.startTime) { self.startTime = timestamp; }

          self.timestamp = timestamp;
          var progress = timestamp - self.startTime;
          self.remaining = self.duration - progress;

          // to ease or not to ease
          if (self.options.useEasing) {
              if (self.countDown) {
                  self.frameVal = self.startVal - self.options.easingFn(progress, 0, self.startVal - self.endVal, self.duration);
              } else {
                  self.frameVal = self.options.easingFn(progress, self.startVal, self.endVal - self.startVal, self.duration);
              }
          } else {
              if (self.countDown) {
                  self.frameVal = self.startVal - ((self.startVal - self.endVal) * (progress / self.duration));
              } else {
                  self.frameVal = self.startVal + (self.endVal - self.startVal) * (progress / self.duration);
              }
          }

          // don't go past endVal since progress can exceed duration in the last frame
          if (self.countDown) {
              self.frameVal = (self.frameVal < self.endVal) ? self.endVal : self.frameVal;
          } else {
              self.frameVal = (self.frameVal > self.endVal) ? self.endVal : self.frameVal;
          }

          // decimal
          self.frameVal = Math.round(self.frameVal*self.dec)/self.dec;

          // format and print value
          self.d.innerHTML = self.options.formattingFn(self.frameVal);

          // whether to continue
          if (progress < self.duration) {
              self.rAF = requestAnimationFrame(self.count);
          } else {
              if (self.callback) { self.callback(); }
          }
      }
      // start your animation
      function start() {
          self.rAF = requestAnimationFrame(self.count);
          return false;
      }

      // toggles pause/resume animation
      function pauseResume() {
          if (!self.paused) {
              self.paused = true;
              cancelAnimationFrame(self.rAF);
          } else {
              self.paused = false;
              delete self.startTime;
              self.duration = self.remaining;
              self.startVal = self.frameVal;
              requestAnimationFrame(self.count);
          }
      }

      // reset to startVal so animation can be run again
      function reset() {
          self.paused = false;
          delete self.startTime;
          self.startVal = startVal;
          cancelAnimationFrame(self.rAF);
          self.d.innerHTML = self.options.formattingFn(self.startVal);
      }

      // pass a new endVal and start animation
      function update(newEndVal) {
          cancelAnimationFrame(self.rAF);
          self.paused = false;
          delete self.startTime;
          self.startVal = self.frameVal;
          self.endVal = Number(newEndVal);
          self.countDown = (self.startVal > self.endVal);
          self.rAF = requestAnimationFrame(self.count);
      }

      // format startVal on initialization
      self.d.innerHTML = self.options.formattingFn(self.startVal);

      // fire on self-init
      start();
  };
}));

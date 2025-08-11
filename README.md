# CountUp.js

CountUp.js is a dependency-free, lightweight JavaScript class that can be used to quickly create animations that display numerical data in a more interesting way.

Despite its name, CountUp can count in either direction, depending on the `startVal` and `endVal` params that you pass.

CountUp.js supports all browsers.

## Features:

* **Lightweight, dependency-free** vanilla JavaScript
* Count up or down
* Optionally use easing for a more interesting animation
* Smart formatting of values
* MIT License

## Usage:

**HTML:**

Give your target element an `id`:
```html
<h1 id="myTargetElement"></h1>
```

**JavaScript:**

First, include the script:
```html
<script src="countup.min.js"></script>
```

Then, create a new `CountUp` instance:
```javascript
var numAnim = new CountUp(target, startVal, endVal, decimals, duration, options);
if (!numAnim.error) {
    numAnim.start();
} else {
    console.error(numAnim.error);
}
```

**Parameters:**

* `target` - id of the html element, or the element itself
* `startVal` - the value you want to begin at
* `endVal` - the value you want to arrive at
* `decimals` - number of decimal places in number, default 0
* `duration` - duration of animation in seconds, default 2
* `options` - optional object of options (see below)

**Options:**

The `options` object can be used to customize the animation. It can contain the following keys:

* `useEasing`: (boolean) - toggle easing, default true
* `useGrouping`: (boolean) - 1,000,000 vs 1000000, default true
* `separator`: (string) - character to use as a separator, default `,`
* `decimal`: (string) - character to use as a decimal, default `.`
* `prefix`: (string) - optional text before the result, default is empty
* `suffix`: (string) - optional text after the result, default is empty

## Social Stuff

* Website: http://agmstudio.io/
* Twitter: [@AGMStudio_io](https://twitter.com/AGMStudio_io)

const { src, dest } = require('gulp');
const uglify = require('gulp-uglify-es').default;
const rename = require('gulp-rename');

function compress() {
  return src('countup.js')
    .pipe(uglify())
    .pipe(rename('countup.min.js'))
    .pipe(dest('.'));
}

exports.default = compress;

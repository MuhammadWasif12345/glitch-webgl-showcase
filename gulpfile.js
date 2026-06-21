'use strict';

var util = require('util');
util.isRegExp = util.isRegExp || function(e) { return Object.prototype.toString.call(e) === '[object RegExp]'; };

require('./gulp/index.js');
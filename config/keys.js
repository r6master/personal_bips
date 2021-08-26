console.log(`keys.js called : ${process.env.NODE_ENV}`)
if (process.env.NODE_ENV === 'production') {
  module.exports = require('./prod');
} else {
  module.exports = require('./dev');
}
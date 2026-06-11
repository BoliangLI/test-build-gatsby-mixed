
// prefer default export if available
const preferDefault = m => (m && m.default) || m


exports.components = {
  "component---src-pages-index-js": preferDefault(require("/Users/liboliang/code/framework-checker/.test-builds/gatsby-mixed/src/pages/index.js"))
}


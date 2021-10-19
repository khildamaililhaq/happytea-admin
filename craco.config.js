const CracoAlias = require('craco-alias')
const path = require('path')
const { getLoader, loaderByName } = require('@craco/craco')

const packagesPath = path.join(__dirname, './packages')
const appsPath = path.join(__dirname, './app')
const excludePath = path.resolve('./node_modules/mapbox-gl/dist/mapbox-gl.js')

function overide() {
  return {
    plugins: [
      {
        plugin: CracoAlias,
        options: {
          source: 'jsconfig',
          baseUrl: '.',
        },
      },
    ],
    webpack: {
      alias: {},
      plugins: [],
      configure: (webpackConfig) => {
        const { isFound, match } = getLoader(webpackConfig, loaderByName('babel-loader'))
        if (isFound) {
          const include = Array.isArray(match.loader.include)
            ? match.loader.include
            : [match.loader.include]

          match.loader.include = include.concat([packagesPath, appsPath])

          const exclude = Array.isArray(match.loader.exclude)
            ? match.loader.exclude
            : [match.loader.exclude]
          match.loader.exclude = exclude.concat[excludePath]
        }

        return webpackConfig
      },
    },
  }
}

module.exports = overide

module.exports = (shipit) => {
  // eslint-disable-next-line global-require
  require('shipit-deploy')(shipit)
  // eslint-disable-next-line global-require
  require('shipit-shared')(shipit)

  shipit.initConfig({
    default: {
      workspace: '/tmp/shipment-panel',
      repositoryUrl: 'git@ekacita.gitlab.com:ekacita/sanlog/shipment-panel.git',
      ignores: ['node_modules'],
      keepReleases: 5,
      keepWorkspace: false,
      deleteOnRollback: false,
      shallowClone: true,
      deploy: {
        remoteCopy: {
          copyAsDir: false,
        },
      },
      shared: {
        baseDir: 'shared',
        dirs: ['node_modules'],
        overwrite: true,
        files: [
          'apps/shipment-panel/.env',
          {
            path: 'apps/shipment-panel/.env',
            overwrite: false,
          },
        ],
      },
    },

    // Staging Server
    staging: {
      servers: [
        {
          host: '139.162.5.250',
          user: 'deploy',
        },
      ],
      deployTo: '/var/www/apps/sanlog/shipment-panel',
      url: 'https://sanlog.ekacita.com',
      branch: 'development',
    },

    // Production Server
    production: {
      servers: [
        {
          host: '1.2.3.4',
          user: 'deploy',
        },
      ],
      deployTo: '/var/www/apps/sanlog/shipment-panel',
      branch: 'production',
    },
  })

  // eslint-disable-next-line max-len
  shipit.blTask('install', () => shipit.remote(`cd ${shipit.releasePath} && npm install`))
  shipit.on('updated', () => shipit.start('install'))
}

// backup shipit

// const currentPath = '/tmp/sanlog-panel'
//
// module.exports = (shipit) => {
//   // eslint-disable-next-line global-require
//   require('shipit-deploy')(shipit)
//   // eslint-disable-next-line global-require
//   require('shipit-shared')(shipit)
// }
//
// shipit.initConfig({
//   default: {
//     deployTo: '/var/www/test/shipment-panel',
//     repositoryUrl: 'git@ekacita.gitlab.com:ekacita/sanlog/shipment-panel.git',
//     ignores: ['.git', 'node_modules'],
//     keepRelease: 10,
//     workspace: currentPath,
//     rsync: ['--del'],
//     shared: {
//       overwrite: true,
//       dirs: ['node_modules'],
//     },
//   },
//   // Staging Server
//   staging: {
//     branch: 'development',
//     servers: [
//       {
//         host: '139.162.5.250',
//         user: 'deploy',
//       },
//     ],
//   },
//   // Production Server
//   production: {
//     branch: 'production',
//     servers: [
//       {
//         host: '1.2.3.4',
//         user: 'deploy',
//       },
//     ],
//   },
// })

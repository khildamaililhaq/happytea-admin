const path = require('path').join(__dirname, 'apps', 'shipment-panel', '.env')
require('dotenv').config({ path })

module.exports = {
  apps: [
    {
      name: 'sanlog:panel',
      cwd: './apps/shipment-panel/build',
      script: 'npx',
      args: 'serve . -s --cors',
    },
  ],
  deploy: {
    staging: {
      user: process.env.DEPLOY_USER,
      host: process.env.DEPLOY_HOST,
      key: process.env.DEPLOY_KEY,
      port: process.env.DEPLOY_PORT,
      ref: 'origin/development',
      repo: 'git@gitlab.com:ekacita/sanlog/shipment-panel.git',
      path: '/home/deploy/testing/node/production',
      'pre-deploy-local': '',
      'post-deploy': `
        npm install --no-audit && \
        npm run build && \
        npm run server:reload
      `,
      'pre-setup': '',
    },
  },
}

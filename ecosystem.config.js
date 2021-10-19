module.exports = {
  apps: [
    {
      name: 'sanlog:panel',
      cwd: './apps/shipment-panel/build',
      script: 'npx',
      args: 'serve . -s --cors',
    },
  ],
}

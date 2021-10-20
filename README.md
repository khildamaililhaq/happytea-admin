# sanlog

Sanlog Front End Mono Repo

  - shipment-panel
## Requirement

| package | version |
| ------- | ------- |
| node    | 16+     |
| npm     | 8+      |
| react   | 17+     |
| mui     | 5+      |

## Browser Support

| browser    | version         |
| ---------- | --------------- |
| -          | > 0.2%           |
| -          | not dead        |
| Opera Mini | not op_mini all |
| Chrome     | not chrome < 51 |
| Safari     | not safari < 10 |

## Installation

  - install nvm `https://github.com/nvm-sh/nvm`
  - cd to project directory
  - run `nvm use`
  - run `npm install -g npm`
  - run `npm install`

## Environment

Create Environtment File ```.env``` in ```apps/shipment-panel``` Directory

```
  REACT_APP_MAPBOX_API_ACCESS_TOKEN=""
  REACT_APP_SENTRY_DSN=""
  REACT_APP_API_HOST=""
  REACT_APP_MIRAGE_HOST="https://my.api.com"
  REACT_APP_API_NAMESPACE="/api"
  REACT_APP_CLIENT_SECRET=""
  REACT_APP_CLIENT_ID=""
  REACT_APP_FORCE_MOCK="TRUE"
  REACT_APP_EXAMPLE_ACCESS_TOKEN=""
  REACT_APP_EXAMPLE_REFRESH_TOKEN=""

  DEPLOY_USER=""
  DEPLOY_KEY="" # path to ssh key
  DEPLOY_PORT=""
  DEPLOY_HOST=""
```

## Command

```sh
  npm run dev # run dev mode
  npm run build # build
  npm run server:local # run production mode
```

## Deployment

```sh
  npm run deploy:setup # Once
  npm run deploy
```

![Sanlog Shipment Panel](./logo.svg)

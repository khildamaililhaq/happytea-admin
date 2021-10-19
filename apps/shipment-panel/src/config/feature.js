/* eslint-disable no-unused-vars */

import env from './env'

const ready = true
const not_ready = false
const display_production = true
const hide_production = false

const feature = {
  authLogin: ready,
  authForgotPassword: not_ready,
  masterDataTruck: not_ready ? display_production : hide_production || env.IS_DEV,
  masterDataRouteTrip: not_ready ? display_production : hide_production || env.IS_DEV,
  masterDataDriver: not_ready ? display_production : hide_production || env.IS_DEV,
  order: not_ready ? display_production : hide_production || env.IS_DEV,
}

export default feature

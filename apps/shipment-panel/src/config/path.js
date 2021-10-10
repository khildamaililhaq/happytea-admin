const path = {
  // root
  root: '/',

  // auth
  login: '/login',
  register: '/register',

  // secured
  securedRoot: '/s/',

  dashboard: '/s/dashboard',
  monitoring: '/s/monitoring',
  masterTruck: '/s/master/truck',
  masterDriver: '/s/master/driver',
  masterRouteTrip: '/s/master/route-trip',
  masterCostRate: '/s/master/cost-rate',
  masterGarage: '/s/master/garage',
  masterCheckpoint: '/s/master/checkpoint',
  masterAddress: '/s/master/address',
  masterPayload: '/s/master/payload',
  masterRoleAccess: '/s/master/role-access',
  masterUserAccount: '/s/master/user-account',
  order: '/s/order',
  queue: '/s/queue',
  monitoringOverview: '/s/monitoring/overview',
  monitoringVehicleRoute: '/s/monitoring/vehicle-route',
  monitoringTrip: '/s/monitoring/trip',
  shipment: '/s/shipment',
  reportShipping: '/s/report/shipping',
  reportFieldOfficer: '/s/report/field-officer',
  reportCoordinator: '/s/report/coordinator',

  error404: '/not-found',
  secureError404: '/s/not-found',
}

export default path

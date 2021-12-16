const secured_root = '/app'
const auth_root = '/auth'

const path = {
  // root
  root: '/',

  // auth
  authRoot: auth_root,
  login: `${auth_root}/login`,
  forgotPassword: `${auth_root}/forgot-password`,
  resetPassword: `${auth_root}/reset-password`,

  // secured
  securedRoot: secured_root,

  dashboard: `${secured_root}/dashboard`,
  monitoring: `${secured_root}/monitoring`,
  masterRouteTrip: `${secured_root}/master/route-trip`,
  masterCostRate: `${secured_root}/master/cost-rate`,
  masterGarage: `${secured_root}/master/garage`,
  masterDestination: `${secured_root}/master/destination`,
  masterCheckpoint: `${secured_root}/master/checkpoint`,
  masterAddress: `${secured_root}/master/address`,
  masterPayload: `${secured_root}/master/payload`,
  masterRoleAccess: `${secured_root}/master/role-access`,
  masterUserAccount: `${secured_root}/master/user-account`,
  masterRole: `${secured_root}/master/role`,
  masterPermission: `${secured_root}/master/permission`,
  masterCustomer: `${secured_root}/master/customer`,
  masterProvince: `${secured_root}/master/province`,
  masterCity: `${secured_root}/master/city`,
  masterDistrict: `${secured_root}/master/district`,
  masterSubdistrict: `${secured_root}/master/subdistrict`,
  masterLading: `${secured_root}/master/lading`,
  masterEmployee: `${secured_root}/master/employee`,
  masterFieldOfficer: `${secured_root}/master/field-officer`,
  masterPlant: `${secured_root}/master/plant`,
  masterDriver: `${secured_root}/driver`,
  driverRequestAccount: `${secured_root}/driver-request-account`,
  order: `${secured_root}/order`,
  assignment: `${secured_root}/order`,
  queue: `${secured_root}/queue`,
  monitoringOverview: `${secured_root}/monitoring/overview`,
  monitoringVehicleRoute: `${secured_root}/monitoring/vehicle-route`,
  monitoringTrip: `${secured_root}/monitoring/trip`,
  shipment: `${secured_root}/shipment`,
  reportShipping: `${secured_root}/report/shipping`,
  reportFieldOfficer: `${secured_root}/report/field-officer`,
  reportCoordinator: `${secured_root}/report/coordinator`,

  financeDriverAllowance: `${secured_root}/finance/driver-allowance`,
  financeLadingCost: `${secured_root}/finance/lading-cost`,
  orderManagement: `${secured_root}/order-assignment/order`,

  truckMonitoring: `${secured_root}/truck/monitoring`,
  truckManagement: `${secured_root}/truck/truck-management`,
  truckTrailer: `${secured_root}/truck/trailer`,

  // Error
  error404: '/not-found',
  secureError404: `${secured_root}/not-found`,
}

export default path

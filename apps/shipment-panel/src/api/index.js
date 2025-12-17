import Axios from 'axios'
import env from '@config/env'
import store from '@lib/store'

import toSearchParams from '@lib/toSearchParams'
import * as cookies from '@lib/cookies'
import { logInAction, logOutAction } from '@lib/auth/authSlice'
import qs from 'qs'

// import { temporaryInterceptor } from '@lib/rolePermission'

export { default as toFormData } from '@lib/toFormData'

const client_id = env.CLIENT_ID
const client_secret = env.CLIENT_SECRET

function paramsSerializer(params) {
  return qs.stringify(params, { arrayFormat: 'indices ' })
}

const identity = (value) => value

const setBearerToken = (request) => {
  const { getState } = store
  const { auth } = getState()
  const access_token = auth?.user?.access_token
  // request.headers.common.Accept = 'application/json'
  request.headers.common.Authorization = `Bearer ${access_token}`
  return request
}

const api = Axios.create({
  baseURL: env.IS_DEV && !env?.DISABLE_API_MOCK ? env.MIRAGE_HOST : env.API_HOST,
  paramsSerializer,
})

const app = Axios.create({
  baseURL: `${env.IS_DEV && !env?.DISABLE_API_MOCK ? env.MIRAGE_HOST : env.API_HOST}${
    env.API_NAMESPACE
  }`,
  paramsSerializer,
})

const refresh = (data, config = {}) =>
  api.post(
    'oauth/token',
    toSearchParams({
      ...data,
      grant_type: 'refresh_token',
      client_id,
      client_secret,
      scope: '',
    }),
    {
      ...config,
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    }
  )

// eslint-disable-next-line no-unused-vars
const handleAuthError = async (_error) => {
  const config = _error?.config
  const refresh_token = cookies.getRefreshToken()

  if (_error?.response?.status === 401 && !config?._retry && !!refresh_token) {
    config._retry = true
    try {
      const { status, data } = await refresh({ refresh_token })
      if (status === 200) {
        //
        store.dispatch(logInAction(data))
        return api(config)
      }
    } catch (e) {
      //
      store.dispatch(logOutAction())
      cookies.removeRefreshToken()
    }
  }
  throw _error
}

// const handleError = async (error) => {
//   const config = error?.config
//   const refresh_token = cookies.getRefreshToken()
//   // logger.log([error?.response?.status, error?.config?.url, error])
//   if (error?.response?.status === 401 && !config?._retry && !!refresh_token) {
//     config._retry = true
//     try {
//       const { status, data } = await refresh({ refresh_token })
//       if (status === 200) {
//         //
//         store.dispatch(logInAction(data))
//       }
//     } catch (e) {
//       //
//     }
//   }
//   if (error?.response?.status === 403 && !config?._retry && !!refresh_token) {
//     config._retry = true
//     try {
//       const { status, data } = await refresh({ refresh_token })
//       if (status === 200) {
//         //
//         store.dispatch(logInAction(data))
//       }
//     } catch (e) {
//       //
//     }
//   }
//   if (error?.response === undefined && error?.message) {
//     // eslint-disable-next-line no-console
//     console.log(error?.message) // ERROR NETWORK
//   }
//   throw error
// }

const api_with_token = app

api_with_token.interceptors.request.use(setBearerToken, identity)
// api_with_token.interceptors.response.use(temporaryInterceptor, handleError)

export const auth = {
  //
  login: (data, config = {}) =>
    api.post(
      'oauth/token',
      {
        ...data,
        grant_type: 'password',
        client_id,
        client_secret,
        scope: '',
      },
      config
    ),

  refresh: async (data, config = {}) => {
    const res = await api.post(
      'oauth/token',
      toSearchParams({
        ...data,
        grant_type: 'refresh_token',
        client_id,
        client_secret,
        scope: '',
      }),
      {
        ...config,
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      }
    )
    return res
  },

  forgotPassword: (data, config = {}) =>
    api.post(
      'auth/forgot',
      {
        ...data,
      },
      config
    ),

  resetPassword: (key, data, config = {}) =>
    api.post(
      `auth/reset-password/${key}`,
      {
        ...data,
      },
      config
    ),

  me: () =>
    api.get('admins/me', {
      headers: {},
    }),
}

export const driver = {
  index: (config = {}) => api_with_token.get('/masters/drivers', config),
  show: (id, config = {}) => api_with_token.get(`/masters/drivers/${id}`, config),
  create: (data, config = {}) => api_with_token.post('/masters/drivers', data, config),
  update: (id, data, config = {}) =>
    api_with_token.put(`/masters/drivers/${id}?_method=put`, data, config),
  destroy: (id, config = {}) => api_with_token.delete(`/masters/drivers/${id}`, config),
}

export const driverRequestAccount = {
  index: (config = {}) => api_with_token.get('/masters/driver-requests', config),
  show: (id, config = {}) => api_with_token.get(`/masters/driver-requests/${id}`, config),
  update: (id, data, config = {}) =>
    api_with_token.put(`/masters/driver-requests/${id}`, data, config),
  destroy: (id, config = {}) => api_with_token.delete(`/masters/driver-requests/${id}`, config),
}

export const user = {
  index: (config = {}) => api_with_token.get('/users', config),
  show: (id, config = {}) => api_with_token.get(`/users/${id}`, config),
  create: (data, config = {}) => api_with_token.post('/users', data, config),
  update: (id, data, config = {}) => api_with_token.post(`/users/${id}?_method=put`, data, config),
  destroy: (id, config = {}) => api_with_token.delete(`/users/${id}`, config),
}

export const truck = {
  index: (config = {}) => api_with_token.get('/masters/trucks', config),
  show: (id, config = {}) => api_with_token.get(`/masters/trucks/${id}`, config),
  create: (data, config = {}) => api_with_token.post('/masters/trucks', data, config),
  update: (id, data, config = {}) =>
    api_with_token.post(`/masters/trucks/${id}?_method=put`, data, config),
  destroy: (id, config = {}) => api_with_token.delete(`/masters/trucks/${id}`, config),
  patch: (id, data, config = {}) =>
    api_with_token.patch(`/masters/trucks/${id}?_method=patch`, data, config),
}

export const route_trip = {
  index: (config = {}) => api_with_token.get('/route_trips', config),
  show: (id, config = {}) => api_with_token.get(`/route_trips/${id}`, config),
  create: (data, config = {}) => api_with_token.post('/route_trips', data, config),
  update: (id, data, config = {}) =>
    api_with_token.post(`/route_trips/${id}?_method=put`, data, config),
  destroy: (id, config = {}) => api_with_token.delete(`/route_trips/${id}`, config),
}

export const role = {
  index: (config = {}) => api_with_token.get('/masters/roles', config),
  permission: (config = {}) => api_with_token.get('/masters/roles/permission', config),
  show: (id, config = {}) => api_with_token.get(`/masters/roles/${id}`, config),
  create: (data, config = {}) => api_with_token.post('/masters/roles', data, config),
  update: (id, data, config = {}) =>
    api_with_token.put(`/masters/roles/${id}?_method=put`, data, config),
  destroy: (id, config = {}) => api_with_token.delete(`/masters/roles/${id}`, config),
}

export const permission = {
  index: (config = {}) => api_with_token.get('/masters/roles/permission', config),
  show: (id, config = {}) => api_with_token.get(`/masters/permissions/${id}`, config),
  create: (data, config = {}) => api_with_token.post('/masters/permissions', data, config),
  update: (id, data, config = {}) => api_with_token.put(`/masters/permissions/${id}`, data, config),
  destroy: (id, config = {}) => api_with_token.delete(`/masters/permissions/${id}`, config),
}

export const customer = {
  index: (config = {}) => api_with_token.get('/masters/customers', config),
  show: (id, config = {}) => api_with_token.get(`/masters/customers/${id}`, config),
  create: (data, config = {}) => api_with_token.post('/masters/customers', data, config),
  update: (id, data, config = {}) =>
    api_with_token.put(`/masters/customers/${id}?_method=put`, data, config),
  destroy: (id, config = {}) => api_with_token.delete(`/masters/customers/${id}`, config),
}

export const sales = {
  index: (config = {}) => api_with_token.get('/masters/saleses', config),
  show: (id, config = {}) => api_with_token.get(`/masters/saleses/${id}`, config),
  create: (data, config = {}) => api_with_token.post('/masters/saleses', data, config),
  update: (id, data, config = {}) =>
    api_with_token.put(`/masters/saleses/${id}?_method=put`, data, config),
  destroy: (id, config = {}) => api_with_token.delete(`/masters/saleses/${id}`, config),
}

export const sprinter = {
  index: (config = {}) => api_with_token.get('/masters/sprinters', config),
  show: (id, config = {}) => api_with_token.get(`/masters/sprinters/${id}`, config),
  create: (data, config = {}) => api_with_token.post('/masters/sprinters', data, config),
  update: (id, data, config = {}) =>
    api_with_token.put(`/masters/sprinters/${id}?_method=put`, data, config),
  destroy: (id, config = {}) => api_with_token.delete(`/masters/sprinters/${id}`, config),
}

export const setting = {
  index: (config = {}) => api_with_token.get('/settings', config),
  create: (data, config = {}) => api_with_token.post('/settings', data, config),
}

export const province = {
  index: (config = {}) => api_with_token.get('/masters/provinces', config),
  show: (id, config = {}) => api_with_token.get(`/masters/provinces/${id}`, config),
  create: (data, config = {}) => api_with_token.post('/masters/provinces', data, config),
  update: (id, data, config = {}) =>
    api_with_token.post(`/masters/provinces/${id}?_method=put`, data, config),
  destroy: (id, config = {}) => api_with_token.delete(`/masters/provinces/${id}`, config),
}

export const city = {
  index: (config = {}) => api_with_token.get('/masters/cities', config),
  show: (id, config = {}) => api_with_token.get(`/masters/cities/${id}`, config),
  create: (data, config = {}) => api_with_token.post('/masters/cities', data, config),
  update: (id, data, config = {}) =>
    api_with_token.post(`/masters/cities/${id}?_method=put`, data, config),
  destroy: (id, config = {}) => api_with_token.delete(`/masters/cities/${id}`, config),
}

export const district = {
  index: (config = {}) => api_with_token.get('/masters/districts', config),
  show: (id, config = {}) => api_with_token.get(`/masters/districts/${id}`, config),
  create: (data, config = {}) => api_with_token.post('/masters/districts', data, config),
  update: (id, data, config = {}) =>
    api_with_token.post(`/masters/districts/${id}?_method=put`, data, config),
  destroy: (id, config = {}) => api_with_token.delete(`/masters/districts/${id}`, config),
}

export const subdistrict = {
  index: (config = {}) => api_with_token.get('/masters/subdistricts', config),
  show: (id, config = {}) => api_with_token.get(`/masters/subdistricts/${id}`, config),
  create: (data, config = {}) => api_with_token.post('/masters/subdistricts', data, config),
  update: (id, data, config = {}) =>
    api_with_token.post(`/masters/subdistricts/${id}?_method=put`, data, config),
  destroy: (id, config = {}) => api_with_token.delete(`/masters/subdistricts/${id}`, config),
}

export const lading = {
  index: (config = {}) => api_with_token.get('/masters/ladings', config),
  show: (id, config = {}) => api_with_token.get(`/masters/ladings/${id}`, config),
  create: (data, config = {}) => api_with_token.post('/masters/ladings', data, config),
  update: (id, data, config = {}) =>
    api_with_token.post(`/masters/ladings/${id}?_method=put`, data, config),
  destroy: (id, config = {}) => api_with_token.delete(`/masters/ladings/${id}`, config),
}

export const garage = {
  index: (config = {}) => api_with_token.get('/masters/garages', config),
  show: (id, config = {}) => api_with_token.get(`/masters/garages/${id}`, config),
  create: (data, config = {}) => api_with_token.post('/masters/garages', data, config),
  update: (id, data, config = {}) =>
    api_with_token.post(`/masters/garages/${id}?_method=put`, data, config),
  destroy: (id, config = {}) => api_with_token.delete(`/masters/garages/${id}`, config),
  patch: (id, data, config = {}) =>
    api_with_token.patch(`/masters/garages/${id}?_method=patch`, data, config),
}

export const destination = {
  index: (config = {}) => api_with_token.get('/masters/destinations', config),
  show: (id, config = {}) => api_with_token.get(`/masters/destinations/${id}`, config),
  create: (data, config = {}) => api_with_token.post('/masters/destinations', data, config),
  update: (id, data, config = {}) =>
    api_with_token.post(`/masters/destinations/${id}?_method=put`, data, config),
  destroy: (id, config = {}) => api_with_token.delete(`/masters/destinations/${id}`, config),
  patch: (id, data, config = {}) =>
    api_with_token.patch(`/masters/destinations/${id}?_method=patch`, data, config),
}

export const fieldOfficer = {
  index: (config = {}) => api_with_token.get('/masters/field-officers', config),
  show: (id, config = {}) => api_with_token.get(`/masters/field-officers/${id}`, config),
  create: (data, config = {}) => api_with_token.post('/masters/field-officers', data, config),
  update: (id, data, config = {}) =>
    api_with_token.post(`/masters/field-officers/${id}?_method=put`, data, config),
  destroy: (id, config = {}) => api_with_token.delete(`/masters/field-officers/${id}`, config),
}

export const employee = {
  index: (config = {}) => api_with_token.get('/masters/users', config),
  show: (id, config = {}) => api_with_token.get(`/masters/users/${id}`, config),
  create: (data, config = {}) => api_with_token.post('/masters/users', data, config),
  update: (id, data, config = {}) => api_with_token.put(`/masters/users/${id}`, data, config),
  destroy: (id, config = {}) => api_with_token.delete(`/masters/users/${id}`, config),
  patch: (id, data, config = {}) =>
    api_with_token.patch(`/masters/users/${id}?_method=patch`, data, config),
}

export const notification = {
  index: (config = {}) => api_with_token.get('/notifications', config),
  show: (id, config = {}) => api_with_token.get(`/notifications/${id}`, config),
}

export const enums = {
  sprinter: (config = {}) => api.get('/enums/sprinter', config),
  statusOrder: (config = {}) => api.get('/enums/status_order', config),
  deliveryCategory: (config = {}) => api.get('/enums/delivery_category', config),
  plant: (config = {}) => api.get('/enums/plant', config),
  product: (config = {}) => api.get('/enums/product', config),
  variant: (config = {}) => api.get('/enums/variant', config),
  order_category: (config = {}) => api.get('/enums/order_category', config),
  employee_positions: (config = {}) => api.get('/enums/position', config),
  customer_category: (config = {}) => api.get('/enums/customer_category', config),
  sales_category: (config = {}) => api.get('/enums/sales_category', config),
  sprinter_category: (config = {}) => api.get('/enums/sprinter_category', config),
  roles: (config = {}) => api.get('/enums/role', config),
  truck_categories: (config = {}) => api_with_token.get('/masters/enum/truck-categories', config),
  lading_categories: (config = {}) => api_with_token.get('/masters/enum/lading-categories', config),
  type_points: (config = {}) => api_with_token.get('/masters/enum/type-points', config),
  trailer_categories: (config = {}) =>
    api_with_token.get('/masters/enum/trailer-categories', config),
  option_religion: (config = {}) => api_with_token.get('/masters/enum/religion', config),
  option_marital_status: (config = {}) =>
    api_with_token.get('/masters/enum/marital-status', config),
  option_vaccine_status: (config = {}) =>
    api_with_token.get('/masters/enum/vaccine-status', config),
  option_gender: (config = {}) => api_with_token.get('/masters/enum/gender', config),
}

export const plant = {
  index: (config = {}) => api_with_token.get('/masters/plants', config),
  show: (id, config = {}) => api_with_token.get(`/masters/plants/${id}`, config),
  create: (data, config = {}) => api_with_token.post('/masters/plants', data, config),
  update: (id, data, config = {}) =>
    api_with_token.put(`/masters/plants/${id}?_method=put`, data, config),
  destroy: (id, config = {}) => api_with_token.delete(`/masters/plants/${id}`, config),
  patch: (id, data, config = {}) =>
    api_with_token.patch(`/masters/plants/${id}?_method=patch`, data, config),
}

export const material = {
  index: (config = {}) => api_with_token.get('/masters/materials', config),
  show: (id, config = {}) => api_with_token.get(`/masters/materials/${id}`, config),
  create: (data, config = {}) => api_with_token.post('/masters/materials', data, config),
  update: (id, data, config = {}) =>
    api_with_token.put(`/masters/materials/${id}?_method=put`, data, config),
  destroy: (id, config = {}) => api_with_token.delete(`/masters/materials/${id}`, config),
  patch: (id, data, config = {}) =>
    api_with_token.patch(`/masters/materials/${id}?_method=patch`, data, config),
}

export const cups = {
  index: (config = {}) => api_with_token.get('/masters/cups', config),
  show: (id, config = {}) => api_with_token.get(`/masters/cups/${id}`, config),
  create: (data, config = {}) => api_with_token.post('/masters/cups', data, config),
  update: (id, data, config = {}) =>
    api_with_token.put(`/masters/cups/${id}?_method=put`, data, config),
  destroy: (id, config = {}) => api_with_token.delete(`/masters/cups/${id}`, config),
  patch: (id, data, config = {}) =>
    api_with_token.patch(`/masters/cups/${id}?_method=patch`, data, config),
}

export const product = {
  index: (config = {}) => api_with_token.get('/masters/products', config),
  show: (id, config = {}) => api_with_token.get(`/masters/products/${id}`, config),
  create: (data, config = {}) => api_with_token.post('/masters/products', data, config),
  update: (id, data, config = {}) =>
    api_with_token.put(`/masters/products/${id}?_method=put`, data, config),
  destroy: (id, config = {}) => api_with_token.delete(`/masters/products/${id}`, config),
  patch: (id, data, config = {}) =>
    api_with_token.patch(`/masters/products/${id}?_method=patch`, data, config),
}

export const transactions = {
  index: (config = {}) => api_with_token.get('/productions/transactions', config),
  show: (id, config = {}) => api_with_token.get(`/productions/transactions/${id}`, config),
  create: (data, config = {}) => api_with_token.post('/productions/transactions', data, config),
  update: (id, data, config = {}) =>
    api_with_token.put(`/productions/transactions/${id}?_method=put`, data, config),
  destroy: (id, config = {}) => api_with_token.delete(`/productions/transactions/${id}`, config),
  publish: (id, config = {}) =>
    api_with_token.put(`/productions/transactions/${id}/publish`, config),
  patch: (id, data, config = {}) =>
    api_with_token.patch(`/productions/transactions/${id}?_method=patch`, data, config),
}

export const batch = {
  index: (config = {}) => api_with_token.get('/productions/batchs', config),
  show: (id, config = {}) => api_with_token.get(`/productions/batchs/${id}`, config),
  create: (data, config = {}) => api_with_token.post('/productions/batchs', data, config),
  update: (id, data, config = {}) =>
    api_with_token.put(`/productions/batchs/${id}?_method=put`, data, config),
  destroy: (id, config = {}) => api_with_token.delete(`/productions/batchs/${id}`, config),
  finish: (id, data, config = {}) =>
    api_with_token.put(`/productions/batchs/${id}/finish`, data, config),
  start: (id, config = {}) => api_with_token.put(`/productions/batchs/${id}/start`, config),
  patch: (id, data, config = {}) =>
    api_with_token.patch(`/productions/batchs/${id}?_method=patch`, data, config),
}

export const productStock = {
  index: (config = {}) => api_with_token.get('/productions/product_stocks', config),
  show: (id, config = {}) => api_with_token.get(`/productions/product_stocks/${id}`, config),
}

export const stock_existing = {
  index: (config = {}) => api_with_token.get('/productions/stocks', config),
  show: (id, config = {}) => api_with_token.get(`/productions/stocks/${id}`, config),
}

export const productVariant = {
  index: (config = {}) => api_with_token.get('/masters/product_variants', config),
  show: (id, config = {}) => api_with_token.get(`/masters/product_variants/${id}`, config),
  create: (data, config = {}) => api_with_token.post('/masters/product_variants', data, config),
  update: (id, data, config = {}) =>
    api_with_token.put(`/masters/product_variants/${id}?_method=put`, data, config),
  destroy: (id, config = {}) => api_with_token.delete(`/masters/product_variants/${id}`, config),
  patch: (id, data, config = {}) =>
    api_with_token.patch(`/masters/product_variants/${id}?_method=patch`, data, config),
}

export const trailer = {
  index: (config = {}) => api_with_token.get('/masters/trailers', config),
  show: (id, config = {}) => api_with_token.get(`/masters/trailers/${id}`, config),
  create: (data, config = {}) => api_with_token.post('/masters/trailers', data, config),
  update: (id, data, config = {}) =>
    api_with_token.post(`/masters/trailers/${id}?_method=put`, data, config),
  destroy: (id, config = {}) => api_with_token.delete(`/masters/trailers/${id}`, config),
  patch: (id, data, config = {}) =>
    api_with_token.patch(`/masters/trailers/${id}?_method=patch`, data, config),
}

export const driverAllowance = {
  index: (config = {}) => api_with_token.get('/finances/driver-allowances', config),
  show: (id, config = {}) => api_with_token.get(`/finances/driver-allowances/${id}`, config),
  create: (data, config = {}) => api_with_token.post('/finances/driver-allowances', data, config),
  update: (id, data, config = {}) =>
    api_with_token.put(`/finances/driver-allowances/${id}?_method=put`, data, config),
  destroy: (id, config = {}) => api_with_token.delete(`/finances/driver-allowances/${id}`, config),
}

export const ladingCost = {
  index: (config = {}) =>
    api_with_token.get('/finances/lading-costs', {
      ...config,
      params: { includes: 'lading, ladingRoutesCosts.plant' },
    }),
  show: (id, config = {}) => api_with_token.get(`/finances/lading-costs/${id}`, config),
  create: (data, config = {}) => api_with_token.post('/finances/lading-costs', data, config),
  update: (id, data, config = {}) =>
    api_with_token.put(`/finances/lading-costs/${id}?_method=put`, data, config),
  destroy: (id, config = {}) => api_with_token.delete(`/finances/lading-costs/${id}`, config),
}

export const truckMonitoring = {
  index: (config = {}) => api_with_token.get('/monitorings/trucks', config),
  generateQr: (config = {}) => api_with_token.post('/monitorings/qr', config),
}

export const orderManagement = {
  index: (config = {}) => api_with_token.get('/orders/orders', config),
  today: (config = {}) => api_with_token.get('/orders/orders/today', config),
  permission: (config = {}) => api_with_token.get('/orders/orders/permission', config),
  show: (id, config = {}) => api_with_token.get(`/orders/orders/${id}`, config),
  create: (data, config = {}) => api_with_token.post('/orders/orders', data, config),
  update: (id, data, config = {}) =>
    api_with_token.put(`/orders/orders/${id}?_method=put`, data, config),
  destroy: (id, config = {}) => api_with_token.delete(`/orders/orders/${id}`, config),
  start: (id, config = {}) => api_with_token.put(`/orders/orders/${id}/start`, config),
  fulfill: (id, config = {}) => api_with_token.put(`/orders/orders/${id}/fulfill`, config),
  patch: (id, data, config = {}) =>
    api_with_token.patch(`/orders/orders/${id}?_method=patch`, data, config),
}

export const packing = {
  index: (config = {}) => api_with_token.get('/orders/packings', config),
  today: (config = {}) => api_with_token.get('/orders/packings/today', config),
  show: (id, config = {}) => api_with_token.get(`/orders/packings/${id}`, config),
  create: (data, config = {}) => api_with_token.post('/orders/packings', data, config),
  update: (id, data, config = {}) =>
    api_with_token.put(`/orders/packings/${id}?_method=put`, data, config),
  destroy: (id, config = {}) => api_with_token.delete(`/orders/packings/${id}`, config),
  start: (id, config = {}) => api_with_token.put(`/orders/packings/${id}/start`, config),
  fulfill: (id, config = {}) => api_with_token.put(`/orders/packings/${id}/fulfill`, config),
  patch: (id, data, config = {}) =>
    api_with_token.patch(`/orders/packings/${id}?_method=patch`, data, config),
}

export const picking = {
  index: (config = {}) => api_with_token.get('/orders/pickings', config),
  today: (config = {}) => api_with_token.get('/orders/pickings/today', config),
  show: (id, config = {}) => api_with_token.get(`/orders/pickings/${id}`, config),
  create: (data, config = {}) => api_with_token.post('/orders/pickings', data, config),
  update: (id, data, config = {}) =>
    api_with_token.put(`/orders/pickings/${id}?_method=put`, data, config),
  destroy: (id, config = {}) => api_with_token.delete(`/orders/pickings/${id}`, config),
  start: (id, config = {}) => api_with_token.put(`/orders/pickings/${id}/start`, config),
  fulfill: (id, config = {}) => api_with_token.put(`/orders/pickings/${id}/pick`, config),
  patch: (id, data, config = {}) =>
    api_with_token.patch(`/orders/pickings/${id}?_method=patch`, data, config),
}

export const delivery = {
  index: (config = {}) => api_with_token.get('/orders/deliveries', config),
  today: (id, config = {}) => api_with_token.get(`/orders/deliveries/${id}/today`, config),
  show: (id, config = {}) => api_with_token.get(`/orders/deliveries/${id}`, config),
  create: (data, config = {}) => api_with_token.post('/orders/deliveries', data, config),
  update: (id, data, config = {}) =>
    api_with_token.put(`/orders/deliveries/${id}?_method=put`, data, config),
  destroy: (id, config = {}) => api_with_token.delete(`/orders/deliveries/${id}`, config),
  start: (id, config = {}) => api_with_token.put(`/orders/deliveries/${id}/start`, config),
  stop: (id, config = {}) => api_with_token.put(`/orders/deliveries/${id}/stop`, config),
  patch: (id, data, config = {}) =>
    api_with_token.patch(`/orders/deliveries/${id}?_method=patch`, data, config),
}

export const incomes = {
  index: (config = {}) => api_with_token.get('/orders/incomes', config),
  show: (id, config = {}) => api_with_token.get(`/orders/incomes/${id}`, config),
  create: (id, data, config = {}) => api_with_token.post(`/orders/incomes/${id}`, data, config),
  update: (id, data, config = {}) => api_with_token.put(`/orders/incomes/${id}`, data, config),
  destroy: (id, config = {}) => api_with_token.delete(`/orders/incomes/${id}`, config),
  print: (id, config = {}) => api_with_token.get(`/orders/incomes/${id}/print`, config),
  patch: (id, data, config = {}) =>
    api_with_token.patch(`/orders/incomes/${id}?_method=patch`, data, config),
}

export const retur = {
  index: (config = {}) => api_with_token.get('/orders/returs', config),
  show: (id, config = {}) => api_with_token.get(`/orders/returs/${id}`, config),
  create: (data, config = {}) => api_with_token.post('/orders/returs/', data, config),
  update: (id, data, config = {}) => api_with_token.put(`/orders/returs/${id}`, data, config),
  destroy: (id, config = {}) => api_with_token.delete(`/orders/returs/${id}`, config),
  patch: (id, data, config = {}) =>
    api_with_token.patch(`/orders/returs/${id}?_method=patch`, data, config),
}

export const dashboards = {
  card: (config = {}) => api_with_token.get('/dashboards/card', config),
  productGraph: (id, config = {}) => api_with_token.get(`/dashboards/product_graph`, config),
  cupGraph: (data, config = {}) => api_with_token.get('/dashboards/_graph', config),
  update: (id, data, config = {}) => api_with_token.put(`/orders/returs/${id}`, data, config),
  destroy: (id, config = {}) => api_with_token.delete(`/orders/returs/${id}`, config),
  patch: (id, data, config = {}) =>
    api_with_token.patch(`/orders/returs/${id}?_method=patch`, data, config),
}

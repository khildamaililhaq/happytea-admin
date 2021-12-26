/* eslint-disable no-console */
import Axios from 'axios'
import env from '@config/env'
import store from '@lib/store'

import toSearchParams from '@lib/toSearchParams'
import * as cookies from '@lib/cookies'
import { logInAction, logOutAction } from '@lib/auth/authSlice'
import qs from 'qs'

import { temporaryInterceptor } from '@lib/rolePermission'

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
  baseURL: `${env.IS_DEV && !env?.DISABLE_API_MOCK ? env.MIRAGE_HOST : env.API_HOST}${
    env.API_NAMESPACE
  }`,
  paramsSerializer,
})

const refresh = (data, config = {}) =>
  api.post(
    'token',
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

const handleError = async (error) => {
  const config = error?.config
  const refresh_token = cookies.getRefreshToken()
  // logger.log([error?.response?.status, error?.config?.url, error])
  if (error?.response?.status === 401 && !config?._retry && !!refresh_token) {
    config._retry = true
    try {
      const { status, data } = await refresh({ refresh_token })
      if (status === 200) {
        //
        store.dispatch(logInAction(data))
      }
    } catch (e) {
      //
    }
  }
  if (error?.response?.status === 403 && !config?._retry && !!refresh_token) {
    config._retry = true
    try {
      const { status, data } = await refresh({ refresh_token })
      if (status === 200) {
        //
        store.dispatch(logInAction(data))
      }
    } catch (e) {
      //
    }
  }
  if (error?.response === undefined && error?.message) {
    // eslint-disable-next-line no-console
    console.log(error?.message) // ERROR NETWORK
  }
  throw error
}

const api_with_token = api

api_with_token.interceptors.request.use(setBearerToken, identity)
api_with_token.interceptors.response.use(temporaryInterceptor, handleError)

export const auth = {
  //
  login: (data, config = {}) =>
    api.post(
      'auth/login',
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
      'token',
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
    api.get('auth/me', {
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
  show: (id, config = {}) => api_with_token.get(`/masters/roles/${id}`, config),
  create: (data, config = {}) => api_with_token.post('/masters/roles', data, config),
  update: (id, data, config = {}) =>
    api_with_token.put(`/masters/roles/${id}?_method=put`, data, config),
  destroy: (id, config = {}) => api_with_token.delete(`/masters/roles/${id}`, config),
}

export const permission = {
  index: (config = {}) => api_with_token.get('/masters/permissions', config),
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
    api_with_token.post(`/masters/customers/${id}?_method=put`, data, config),
  destroy: (id, config = {}) => api_with_token.delete(`/masters/customers/${id}`, config),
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
  index: (config = {}) => api_with_token.get('/masters/employees', config),
  show: (id, config = {}) => api_with_token.get(`/masters/employees/${id}`, config),
  create: (data, config = {}) => api_with_token.post('/masters/employees', data, config),
  update: (id, data, config = {}) =>
    api_with_token.post(`/masters/employees/${id}?_method=put`, data, config),
  destroy: (id, config = {}) => api_with_token.delete(`/masters/employees/${id}`, config),
  patch: (id, data, config = {}) =>
    api_with_token.patch(`/masters/employees/${id}?_method=patch`, data, config),
}

export const enums = {
  employee_positions: (config = {}) =>
    api_with_token.get('/masters/enum/employee_positions', config),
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
    api_with_token.post(`/masters/plants/${id}?_method=put`, data, config),
  destroy: (id, config = {}) => api_with_token.delete(`/masters/plants/${id}`, config),
  patch: (id, data, config = {}) =>
    api_with_token.patch(`/masters/plants/${id}?_method=patch`, data, config),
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
  index: (config = {}) => api_with_token.get('/transactions/delivery-orders', config),
  show: (id, config = {}) => api_with_token.get(`/transactions/delivery-orders/${id}`, config),
  create: (data, config = {}) => api_with_token.post('/transactions/delivery-orders', data, config),
  update: (id, data, config = {}) =>
    api_with_token.post(`/transactions/delivery-orders/${id}?_method=put`, data, config),
  destroy: (id, config = {}) =>
    api_with_token.delete(`/transactions/delivery-orders/${id}`, config),
  patch: (id, data, config = {}) =>
    api_with_token.patch(`/transactions/delivery-orders/${id}?_method=patch`, data, config),
  listQueueTruck: (assignment_id, config = {}) =>
    api_with_token.get(`/transactions/assignments/queue/trucks/${assignment_id}`, config),
  createAssignment: (data, config = {}) =>
    api_with_token.post('/transactions/assignments', data, config),
  showAssignment: (id, config = {}) =>
    api_with_token.get(`/transactions/assignments/${id}`, config),
  updateAssignment: (id, data, config = {}) =>
    api_with_token.put(`/transactions/assignments/${id}`, data, config),
  patchAssignment: (id, config = {}) =>
    api_with_token.patch(`/transactions/assignments/${id}`, config),
  createShipment: (data, config = {}) =>
    api_with_token.post('/transactions/shipments', data, config),
  confirmShipment: (truck_id, config) =>
    api_with_token.get(`/transactions/shipments/show-confirm/${truck_id}`, config),
}

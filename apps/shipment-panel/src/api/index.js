import Axios from 'axios'
import env from '@config/env'

export { default as toFormData } from '@lib/toFormData'

const api = Axios.create({
  baseURL: `${env.IS_DEV ? env.MIRAGE_HOST : env.API_HOST}${env.API_NAMESPACE}`,
})

export const auth = {
  login: (data, config = {}) =>
    api.post(
      'auth/login',
      {
        ...data,
        grant_type: 'password',
        client_id: env.CLIENT_ID,
        client_secret: env.CLIENT_SECRET,
        scope: '',
      },
      config
    ),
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
}

export const driver = {
  index: (config = {}) => api.get('/drivers', config),
  show: (id, config = {}) => api.get(`/drivers/${id}`, config),
  create: (data, config = {}) => api.post('/drivers', data, config),
  update: (id, data, config = {}) => api.put(`/drivers/${id}`, data, config),
  destroy: (id, config = {}) => api.delete(`/drivers/${id}`, config),
}

export const user = {
  index: (config = {}) => api.get('/users', config),
  show: (id, config = {}) => api.get(`/users/${id}`, config),
  create: (data, config = {}) => api.post('/users', data, config),
  update: (id, data, config = {}) => api.put(`/users/${id}`, data, config),
  destroy: (id, config = {}) => api.delete(`/users/${id}`, config),
}

export const truck = {
  index: (config = {}) => api.get('/trucks', config),
  show: (id, config = {}) => api.get(`/trucks/${id}`, config),
  create: (data, config = {}) => api.post('/trucks', data, config),
  update: (id, data, config = {}) => api.put(`/trucks/${id}`, data, config),
  destroy: (id, config = {}) => api.delete(`/trucks/${id}`, config),
}

export const route_trip = {
  index: (config = {}) => api.get('/route_trips', config),
  show: (id, config = {}) => api.get(`/route_trips/${id}`, config),
  create: (data, config = {}) => api.post('/route_trips', data, config),
  update: (id, data, config = {}) => api.put(`/route_trips/${id}`, data, config),
  destroy: (id, config = {}) => api.delete(`/route_trips/${id}`, config),
}

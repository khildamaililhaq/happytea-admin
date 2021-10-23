/* eslint-disable no-console */
import { createServer, Model, Factory, Response } from 'miragejs'
import faker from 'faker'
import fromFormData from '@lib/fromFormData'

faker.locale = 'id_ID'

const timing = 600

function paginator(items, request) {
  const current_page = parseInt(request?.queryParams?.page ?? 1, 10)
  const per_page = parseInt(request?.queryParams?.per_page ?? 10, 10)
  const offset = (current_page - 1) * per_page
  const paginatedItems = items?.slice?.(offset)?.slice?.(0, per_page)
  const total_page = Math.ceil(items?.length / per_page)

  const paginatedMaps = (item) => ({
    ...item?.attrs,
    id: parseInt(item?.attrs?.id, 10),
  })

  const data = paginatedItems?.models?.map?.(paginatedMaps) ?? []
  const next_page = total_page > current_page ? current_page + 1 : null
  const prev_page = current_page - 1 ? current_page - 1 : null
  const total_data = items?.length ?? 0

  return {
    current_page,
    data,
    next_page,
    prev_page,
    total_data,
    total_page,
  }
}

function requestParamsId(request) {
  return parseInt(request?.params?.id, 10)
}

function byId(id, schema, model) {
  const data = schema?.[model]?.find?.(id)
  return data ?? null
}

function code_destination() {
  return faker.helpers.randomize([
    ['JBG', 'Jombang'],
    ['SUB', 'Surabaya'],
    ['PRO', 'Probolinggo'],
    ['YOG', 'Yogyakarta'],
    ['PWT', 'Purwokerto'],
    ['PLB', 'Palembang'],
    ['TNK', 'Tarakan'],
  ])
}

export default (env) => {
  createServer({
    logging: false,

    //
    models: {
      driver: Model,
      user: Model,
      truck: Model,
      route_trip: Model,
    },

    factories: {
      //
      user: Factory.extend({
        avatar: () => faker.image.dataUri(),
        name: () => `${faker.name.firstName(0)} ${faker.name.lastName(0)}`,
        nik: () => `NIK ${faker.finance.account(6)}`,
        email: () => faker.internet.email(),
        access_role: () =>
          faker.helpers.randomize(['Super Admin', 'Accounting', 'Admin', 'Supervisor']),
        active: () => faker.helpers.randomize([true, false]),
        phone: () => faker.phone.phoneNumber('(###) ###-####'),
        address: () => faker.address.cityName(),
        bank: () => faker.helpers.randomize(['BNI', 'MANDIRI', 'BCA', 'BRI']),
        bank_account: () => faker.finance.account(12),
        status: () => faker.datatype.boolean(),
      }),

      //
      driver: Factory.extend({
        avatar: () => faker.image.dataUri(200, 200, '#CCCCCC'),
        name: () => `${faker.name.firstName(0)} ${faker.name.lastName(0)}`,
        nik: () => `NIK ${faker.finance.account(6)}`,
        phone: () => faker.phone.phoneNumber('081#########'),
        address: () => faker.address.cityName(),
        bank: () => faker.helpers.randomize(['BNI', 'MANDIRI', 'BCA', 'BRI']),
        bank_account: () => faker.finance.account(12),
        status: () => faker.datatype.boolean(),
      }),

      //
      routeTrip: Factory.extend({
        code: () => code_destination()[0],
        destination: () => code_destination()[1],
        lead_time: () => 1.5,
        round_trip: () => 3,
        truck_type: () => 'tronton',
        capacity: () => 44,
        regular: () => 123.456,
        non_regular: () => 123.456,
      }),

      //
      truck: Factory.extend({
        plate_number: () =>
          `${faker.random.arrayElement(['b', 'w', 'bg'])} ${faker.datatype.number({
            min: 1000,
            max: 9999,
          })} ${faker.random.alpha(3)}`,
        year: () => faker.random.arrayElement([2000, 2001, 2002, 2003]),
        brand: () => 'Mitsubishi FUSO FM 1234',
        status: () => faker.datatype.boolean(),
      }),
    },

    //
    seeds(server) {
      server.createList('driver', 20)
      server.createList('routeTrip', 8)
      server.createList('user', 10)
      server.createList('truck', 20)
    },

    //
    routes() {
      this.passthrough(`${env.API_HOST}/**`)
      this.passthrough('https://api.mapbox.com/**')

      this.passthrough((request) => {
        return !request.url?.startsWith(env.MIRAGE_HOST)
      })

      Object.defineProperty(window.WebAssembly, 'instantiateStreaming', { value: null })

      // eslint-disable-next-line no-prototype-builtins
      if (!window.Request.prototype.hasOwnProperty('signal')) {
        window.Request.prototype.signal = undefined
      }

      const originalPassthroughRequests = this.pretender.passthroughRequest.bind(this.pretender)

      this.pretender.passthroughRequest = (verb, path, request) => {
        // Needed because responseType is not set correctly in Mirages passthrough
        // for more details see: https://github.com/miragejs/miragejs/issues/1915
        if (verb === 'GET' && path.match(/\.webp|\.png|\.pbf|\.wasm/)) {
          request.responseType = 'arraybuffer'
        }

        return originalPassthroughRequests(verb, path, request)
      }

      this.urlPrefix = env.MIRAGE_HOST
      this.namespace = env.API_NAMESPACE

      this.post(
        '/token',
        async (...[, request]) => {
          console.log(request)
          return new Response(
            200,
            {},
            {
              token_type: 'Bearer',
              expires_in: 31536000,
              access_token: env.EXAMPLE_ACCESS_TOKEN,
              refresh_token: env.EXAMPLE_REFRESH_TOKEN,
            }
          )
        },
        { timing }
      )

      // auth
      this.post(
        '/auth/login',
        async (...[, request]) => {
          const values = JSON.parse(request?.requestBody ?? {})
          const success = values?.username?.endsWith('.com')
          const successResponse = {
            token_type: 'Bearer',
            expires_in: 31536000,
            access_token: env.EXAMPLE_ACCESS_TOKEN,
            refresh_token: env.EXAMPLE_REFRESH_TOKEN,
          }
          const responseData = success ? successResponse : { message: 'Terjadi Kesalahan' }
          return new Response(success ? 200 : 422, {}, responseData)
        },
        { timing }
      )

      this.post(
        '/auth/forgot',
        async (...[, request]) => {
          const exist = JSON.parse(request?.requestBody)?.email?.startsWith?.('ok')
          return new Response(
            exist ? 200 : 404,
            {},
            {
              message: exist
                ? 'Permintaan anda telah dikirim melalui email'
                : 'Email yang dimasukan tidak terdaftar',
            }
          )
        },
        { timing }
      )

      this.post(
        '/auth/reset-password/:key',
        async (...[, request]) => {
          const body = JSON.parse(request?.requestBody)
          const key = request?.params?.key
          const password = body?.password
          const confirm_password = body?.confirm_password
          let success = false

          if (
            key?.startsWith('ok') &&
            password === confirm_password &&
            password?.startsWith('ok') &&
            password?.length >= 6
          ) {
            success = true
          }

          return new Response(
            success ? 200 : 422,
            {},
            {
              message: success
                ? 'Perubahan kata sandi sukses dilakukan'
                : 'pembuatan kata sandi gagal, karena kunci yang dimasukan tidak sesuai!',
            }
          )
        },
        { timing }
      )

      // users
      this.get('/users', (schema, request) => paginator(schema.users.all(), request), {
        timing,
      })

      this.get(
        '/users/:id',
        (schema, request) => byId(requestParamsId(request), schema, 'users')?.attrs,
        { timing }
      )

      this.post(
        '/users',
        async (schema, request) => {
          let data = request?.requestBody
          data = await fromFormData(data)
          const model = schema?.users?.new?.(data)
          model?.save?.()
          return model?.id
        },
        { timing }
      )

      this.put(
        '/users/:id',
        async (schema, request) => {
          const model = byId(requestParamsId(request), schema, 'users')
          let data = request?.requestBody
          data = await fromFormData(data)
          model.update({ ...model?.attrs, ...data })
          return { message: 'success' }
        },
        { timing }
      )

      this.delete(
        '/users/:id',
        (schema, request) => {
          let exists = false
          const model = byId(requestParamsId(request), schema, 'users')
          if (model?.attrs?.id) {
            model?.destroy?.()
            exists = true
          }
          return new Response(exists ? 200 : 404, {}, { message: exists ? 'success' : 'not-found' })
        },
        { timing }
      )
      // users end

      // drivers
      this.get('/drivers', (schema, request) => paginator(schema.drivers.all(), request), {
        timing,
      })

      this.get(
        '/drivers/:id',
        (schema, request) => byId(requestParamsId(request), schema, 'drivers')?.attrs,
        { timing }
      )

      this.post(
        '/drivers',
        async (schema, request) => {
          let data = request?.requestBody
          data = await fromFormData(data)
          const model = schema?.drivers?.new?.(data)
          model?.save?.()
          return model?.id
        },
        { timing }
      )

      this.put(
        '/drivers/:id',
        async (schema, request) => {
          const model = byId(requestParamsId(request), schema, 'drivers')
          let data = request?.requestBody
          data = await fromFormData(data)
          model.update({ ...model?.attrs, ...data })
          return { message: 'success' }
        },
        { timing }
      )

      this.delete(
        '/drivers/:id',
        (schema, request) => {
          let exists = false
          const model = byId(requestParamsId(request), schema, 'drivers')
          if (model?.attrs?.id) {
            model?.destroy?.()
            exists = true
          }
          return new Response(exists ? 200 : 404, {}, { message: exists ? 'success' : 'not-found' })
        },
        { timing }
      )
      // drivers end

      // trucks
      this.get('/trucks', (schema, request) => paginator(schema.trucks.all(), request), {
        timing,
      })

      this.get(
        '/trucks/:id',
        (schema, request) => byId(requestParamsId(request), schema, 'trucks')?.attrs,
        { timing }
      )

      this.post(
        '/trucks',
        async (schema, request) => {
          let data = request?.requestBody
          data = await fromFormData(data)
          const model = schema?.trucks?.new?.(data)
          model?.save?.()
          return model?.id
        },
        { timing }
      )

      this.put(
        '/trucks/:id',
        async (schema, request) => {
          const model = byId(requestParamsId(request), schema, 'trucks')
          let data = request?.requestBody
          data = await fromFormData(data)
          model.update({ ...model?.attrs, ...data })
          return { message: 'success' }
        },
        { timing }
      )

      this.delete(
        '/trucks/:id',
        (schema, request) => {
          let exists = false
          const model = byId(requestParamsId(request), schema, 'trucks')
          if (model?.attrs?.id) {
            model?.destroy?.()
            exists = true
          }
          return new Response(exists ? 200 : 404, {}, { message: exists ? 'success' : 'not-found' })
        },
        { timing }
      )
      // trucks end

      // route trips
      this.get('/route_trips', (schema, request) => paginator(schema.routeTrips.all(), request), {
        timing,
      })

      this.get(
        '/route_trips/:id',
        (schema, request) => byId(requestParamsId(request), schema, 'routeTrips')?.attrs,
        { timing }
      )

      this.post(
        '/route_trips',
        async (schema, request) => {
          let data = request?.requestBody
          data = await fromFormData(data)
          const model = schema?.routeTrips?.new?.(data)
          model?.save?.()
          return model?.id
        },
        { timing }
      )

      this.put(
        '/route_trips/:id',
        async (schema, request) => {
          const model = byId(requestParamsId(request), schema, 'routeTrips')
          let data = request?.requestBody
          data = await fromFormData(data)
          model.update({ ...model?.attrs, ...data })
          return { message: 'success' }
        },
        { timing }
      )

      this.delete(
        '/route_trips/:id',
        (schema, request) => {
          let exists = false
          const model = byId(requestParamsId(request), schema, 'routeTrips')
          if (model?.attrs?.id) {
            model?.destroy?.()
            exists = true
          }
          return new Response(exists ? 200 : 404, {}, { message: exists ? 'success' : 'not-found' })
        },
        { timing }
      )
      // route trips end
    },
    // end routes
  })
}

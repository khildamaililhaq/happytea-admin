/* eslint-disable no-unused-vars */
import { createServer, Model, Factory } from 'miragejs'
import faker from 'faker'

faker.locale = 'id_ID'

function paginator(items, current_page = 1, per_page = 10) {
  const offset = (current_page - 1) * per_page

  const paginatedItems = items.slice(offset).slice(0, per_page)
  const total_page = Math.ceil(items.length / per_page)
  return {
    current_page,
    data: paginatedItems.models.map((item) => ({
      ...item.attrs,
      id: parseInt(item.attrs.id, 10),
    })),
    next_page: total_page > current_page ? current_page + 1 : null,
    prev_page: current_page - 1 ? current_page - 1 : null,
    total_data: items.length,
    total_page,
  }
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
    models: {
      driver: Model,
      user: Model,
      truck: Model,
      routeTrip: Model,
    },
    factories: {
      user: Factory.extend({
        avatar: () => faker.image.dataUri(),
        name: () => `${faker.name.firstName(0)} ${faker.name.lastName(0)}`,
        nik: () => `NIK ${faker.finance.account(6)}`,
        email: () => faker.internet.email(),
        access_role: () =>
          faker.helpers.randomize([
            'Super Admin',
            'Accounting',
            'Admin',
            'Supervisor',
          ]),
        active: () => faker.helpers.randomize([true, false]),
        phone: () => faker.phone.phoneNumber('(###) ###-####'),
        address: () => faker.address.cityName(),
        bank: () => faker.helpers.randomize(['BNI', 'MANDIRI', 'BCA', 'BRI']),
        bank_account: () => faker.finance.account(12),
        status: () => faker.datatype.boolean(),
      }),
      driver: Factory.extend({
        avatar: () => faker.image.dataUri(),
        name: () => `${faker.name.firstName(0)} ${faker.name.lastName(0)}`,
        nik: () => `NIK ${faker.finance.account(6)}`,
        phone: () => faker.phone.phoneNumber('081#########'),
        address: () => faker.address.cityName(),
        bank: () => faker.helpers.randomize(['BNI', 'MANDIRI', 'BCA', 'BRI']),
        bank_account: () => faker.finance.account(12),
        status: () => faker.datatype.boolean(),
      }),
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
      truck: Factory.extend({
        plate_number: () =>
          `${faker.random.arrayElement([
            'b',
            'w',
            'bg',
          ])} ${faker.datatype.number({
            min: 1000,
            max: 9999,
          })} ${faker.random.alpha(3)}`,
        year: () => faker.random.arrayElement([2000, 2001, 2002, 2003]),
        brand: () => 'Mitsubishi FUSO FM 1234',
        status: () => faker.datatype.boolean(),
      }),
    },
    seeds(server) {
      server.createList('driver', 20)
      server.createList('routeTrip', 8)
      server.createList('user', 10)
      server.createList('truck', 20)
    },
    routes() {
      // eslint-disable-next-line no-prototype-builtins
      if (!window.Request.prototype.hasOwnProperty('signal')) {
        window.Request.prototype.signal = undefined
      }

      const oldPassthroughRequests = this.pretender.passthroughRequest.bind(
        this.pretender
      )

      this.pretender.passthroughRequest = (verb, path, request) => {
        // Needed because responseType is not set correctly in Mirages passthrough
        // for more details see: https://github.com/miragejs/miragejs/issues/1915

        if (verb === 'GET' && path.match(/\.webp|\.png|\.pbf/)) {
          request.responseType = 'arraybuffer'
        }
        return oldPassthroughRequests(verb, path, request)
      }

      this.passthrough((request) => {
        return !request.url?.startsWith(env.API_HOST)
      })

      this.urlPrefix = env.API_HOST
      this.namespace = env.API_NAMESPACE
      this.get(
        '/users',
        (schema, request) => {
          const all = schema.users.all()
          let page = request.queryParams?.page ?? 1
          page = parseInt(page, 10)
          const paginated = paginator(all, page, 10)
          return paginated
        },
        { timing: 1000 }
      )
      this.get(
        '/drivers',
        (schema, request) => {
          const all = schema.drivers.all()
          let page = request.queryParams?.page ?? 1
          page = parseInt(page, 10)
          const paginated = paginator(all, page, 10)
          return paginated
        },
        { timing: 1000 }
      )
      this.get(
        '/drivers/:id',
        (schema, request) => {
          let id = request?.params?.id
          id = parseInt(id, 10)
          const data = schema.drivers.find(id)
          return data
        },
        { timing: 1000 }
      )
      this.get(
        '/trucks',
        (schema, request) => {
          const all = schema.trucks.all()
          let page = request.queryParams?.page ?? 1
          page = parseInt(page, 10)
          const paginated = paginator(all, page, 10)
          return paginated
        },
        { timing: 1000 }
      )
      this.get(
        '/trucks/:id',
        (schema, request) => {
          let id = request?.params?.id
          id = parseInt(id, 10)
          const data = schema.trucks.find(id)
          return data
        },
        { timing: 1000 }
      )
      this.get(
        '/route-trips',
        (schema, request) => {
          const all = schema.routeTrips.all()
          let page = request.queryParams?.page ?? 1
          page = parseInt(page, 10)
          const paginated = paginator(all, page, 10)
          return paginated
        },
        { timing: 1000 }
      )
      this.get(
        '/route-trips/:id',
        (schema, request) => {
          let id = request?.params?.id
          id = parseInt(id, 10)
          const data = schema.routeTrips.find(id)
          return data
        },
        { timing: 1000 }
      )
    },
  })
}

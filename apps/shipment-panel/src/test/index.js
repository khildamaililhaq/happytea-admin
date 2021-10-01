import { createServer } from 'miragejs'

export default () => {
  createServer({
    routes() {
      this.get('/api/users', () => ({ users: [{ id: 1, name: 'Bob' }] }))
    },
  })
}

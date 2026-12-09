import { Hono } from 'hono'

const app = new Hono()

app.get('/', (c) => {
  return c.text('API inventaris Laboratorium')
})

export default app

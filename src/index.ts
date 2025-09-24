import { swagger } from '@elysiajs/swagger'
import { Elysia } from 'elysia'

import { mapRoute } from './map/route'

const app = new Elysia()
  .use(swagger())
  .onError(({ error, code }) => {
    if (code === 'NOT_FOUND') {
      return 'Not Found :('
    }
    console.error(error)
  })
  .use(mapRoute)
  .listen(3000)

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
)

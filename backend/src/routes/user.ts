import { Hono } from 'hono'
import { sign } from 'hono/jwt'
import { getPrisma } from '../db'
import { signinInput, signupInput } from '@nikhil-784/medium-common'

export const userRouter = new Hono<{
  Bindings: {
    HYPERDRIVE: Hyperdrive
    JWT_SECRET: string
  }
}>()

userRouter.post('/signup', async (c) => {
    const body = await c.req.json()
    const { success } = signupInput.safeParse(body)
    if(!success) {
        c.status(411)
        return c.json({ message: 'Inputs not correct' })
    }

    const prisma = getPrisma(c.env.HYPERDRIVE.connectionString)

  try {
    const user = await prisma.user.create({
      data: {
        email: body.email,
        password: body.password,
        name: body.name,
      },
    })

    const jwt = await sign({ id: user.id }, c.env.JWT_SECRET)
    return c.json({ jwt })
  } catch (e) {
    c.status(403)
    return c.json({ 
        error: 'Error while signing up',
    })
  }
})

userRouter.post('/signin', async (c) => {
    const body = await c.req.json()
    const { success } = signinInput.safeParse(body)
    if (!success) {
        c.status(411)
        return c.json({ message: 'Inputs not correct' })
    }

    const prisma = getPrisma(c.env.HYPERDRIVE.connectionString)

  try {
    const user = await prisma.user.findUnique({
      where: {
        email: body.email,
        password: body.password,
      },
    })

    if (!user) {
      c.status(403)
      return c.json({ error: 'Invalid credentials' })
    }

    const jwt = await sign({ id: user.id }, c.env.JWT_SECRET)
    return c.json({ jwt })
  } catch (e) {
    c.status(403)
    return c.json({ error: 'Error while signing in' })
  }
})

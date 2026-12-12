import { Hono } from 'hono'
import { verify } from 'hono/jwt'
import { createBlogInput, updateBlogInput } from '@nikhil-784/medium-common'
import { getPrisma } from '../db'

export const blogRouter = new Hono<{
  Bindings: {
    HYPERDRIVE: Hyperdrive
    JWT_SECRET: string
  }
  Variables: {
    userId: string
  }
}>()

// Auth middleware protecting all /api/v1/blog/* routes
blogRouter.use('/*', async (c, next) => {
  const authHeader = c.req.header('authorization') || ''
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : authHeader

  try {
    const user = await verify(token, c.env.JWT_SECRET, 'HS256')
    if (user && typeof user.id === 'string') {
      c.set('userId', user.id)
      await next()
    } else {
      c.status(403)
      return c.json({ message: 'You are not logged in' })
    }
  } catch (e) {
    c.status(403)
    return c.json({ message: 'You are not logged in' })
  }
})

// Create a new blog post
blogRouter.post('/', async (c) => {
    const body = await c.req.json()
    const { success } = createBlogInput.safeParse(body)
    if (!success) {
        c.status(411)
        return c.json({ message: 'Inputs not correct' })
    }

    const prisma = getPrisma(c.env.HYPERDRIVE.connectionString)
  const authorId = c.get('userId')

  const blog = await prisma.post.create({
    data: {
      title: body.title,
      content: body.content,
      authorId,
    },
  })

  return c.json({ id: blog.id })
})

// Update an existing blog post
blogRouter.put('/', async (c) => {
    const body = await c.req.json()
    const { success } = updateBlogInput.safeParse(body)
    if (!success) {
        c.status(411)
        return c.json({ message: 'Inputs not correct' })
    }

    const prisma = getPrisma(c.env.HYPERDRIVE.connectionString)

  const blog = await prisma.post.update({
    where: {
      id: body.id,
    },
    data: {
      title: body.title,
      content: body.content,
    },
  })

  return c.json({ id: blog.id })
})

// Fetch all blog posts 
blogRouter.get('/bulk', async (c) => {
  const prisma = getPrisma(c.env.HYPERDRIVE.connectionString)

  const blogs = await prisma.post.findMany({
    select: {
      content: true,
      title: true,
      id: true,
      author: {
        select: {
          name: true,
        },
      },
    },
  })

  return c.json({ blogs })
})

// Fetch a single blog post by ID
blogRouter.get('/:id', async (c) => {
  const prisma = getPrisma(c.env.HYPERDRIVE.connectionString)
  const id = c.req.param('id')

  try {
    const blog = await prisma.post.findFirst({
      where: {
        id,
      },
      select: {
        id: true,
        title: true,
        content: true,
        author: {
          select: {
            name: true,
          },
        },
      },
    })

    return c.json({ blog })
  } catch (e) {
    c.status(411)
    return c.json({ message: 'Error while fetching blog post' })
  }
})

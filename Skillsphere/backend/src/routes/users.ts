import { Router, Request, Response } from 'express'
import { prisma } from '../../lib/prisma'

const router = Router()

router.get('/search', async (req: Request, res: Response) => {
  try {
    const q = (req.query.q as string)?.trim() ?? ''

    if (!q) {
      res.json({ users: [] })
      return
    }

    const users = await prisma.user.findMany({
      where: {
        OR: [
          { username: { contains: q, mode: 'insensitive' } },
          { displayName: { contains: q, mode: 'insensitive' } },
        ],
      },
      select: {
        id: true,
        username: true,
        displayName: true,
        
        avatarUrl: true,
        bio: true,
      },
      take: 20,
    })

    res.json({ users })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Internal server error' })
  }
})

export default router

import { Router } from 'express'
import { prisma } from '../../lib/prisma'
import { requireAuth, AuthRequest } from '../middleware/requireAuth'

const router = Router()

// GET /api/users/search?q=term&limit=10
router.get('/search', requireAuth, async (req: AuthRequest, res) => {
  try {
    const q = String(req.query.q ?? '')
    const limit = Math.min(50, Number(req.query.limit) || 10)

    if (!q.trim()) {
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
      take: limit,
    })

    res.json({ users })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Server error' })
  }
})

// GET /api/users/:username  (public)
router.get('/:username', async (req, res) => {
  try {
    const { username } = req.params
    const user = await prisma.user.findUnique({
      where: { username },
      select: {
        id: true,
        username: true,
        displayName: true,
        avatarUrl: true,
        bio: true,
      },
    })

    if (!user) {
      res.status(404).json({ error: 'User not found' })
      return
    }

    res.json(user)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Server error' })
  }
})

export default router

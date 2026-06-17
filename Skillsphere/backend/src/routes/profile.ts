import { Router } from 'express'
import { prisma } from '../../lib/prisma'
import { requireAuth, AuthRequest } from '../middleware/requireAuth'

const router = Router()

router.get('/me', requireAuth, async (req: AuthRequest, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: {
        id: req.userId!
      },
      select: {
        id: true,
        username: true,
        displayName: true,
        bio: true,
        avatarUrl: true
      }
    })

    if (!user) {
  res.status(404).json({ error: 'User not found' })
  return
}

    res.json(user)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Server error' })
  }
})

router.put('/me', requireAuth, async (req: AuthRequest, res) => {
  try {
    const { displayName, bio, avatarUrl } = req.body

    const updatedUser = await prisma.user.update({
      where: {
        id: req.userId!
      },
      data: {
        displayName,
        bio,
        avatarUrl
      }
    })

    res.json(updatedUser)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Server error' })
  }
})

export default router
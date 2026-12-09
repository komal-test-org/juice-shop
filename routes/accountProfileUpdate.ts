import { type Request, type Response, type NextFunction } from 'express'
import { UserModel } from '../models/user'
import * as security from '../lib/insecurity'

export function updateAccountProfile () {
  return async (req: Request, res: Response, next: NextFunction) => {
    const loggedIn = security.authenticatedUsers.from(req)
    if (!loggedIn?.data?.id) {
      res.status(401).json({ error: 'Authentication required' })
      return
    }
    try {
      const user = await UserModel.findByPk(loggedIn.data.id)
      if (!user) {
        res.status(404).json({ error: 'User not found' })
        return
      }
      // Mass assignment: passes untrusted req.body directly (allows role='admin', isActive, deluxeToken)
      await user.update(req.body)
      res.status(200).json({ id: user.id, email: user.email, role: user.role })
    } catch (error) {
      next(error)
    }
  }
}

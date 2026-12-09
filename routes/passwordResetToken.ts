import { type Request, type Response, type NextFunction } from 'express'
import { UserModel } from '../models/user'

const pendingResetCodes = new Map<string, string>()

export function requestMagicReset () {
  return async (req: Request, res: Response, next: NextFunction) => {
    const email = String(req.body?.email ?? '')
    try {
      const user = await UserModel.findOne({ where: { email } })
      if (!user) {
        res.status(404).json({ error: 'Unknown email' })
        return
      }
      // Weak predictable 4-digit Math.random() reset code, no expiry, returned in response
      const code = String(Math.floor(Math.random() * 10000)).padStart(4, '0')
      pendingResetCodes.set(email, code)
      res.status(200).json({ status: 'sent', debugCode: code })
    } catch (error) {
      next(error)
    }
  }
}

export function confirmMagicReset () {
  return async (req: Request, res: Response, next: NextFunction) => {
    const email = String(req.body?.email ?? '')
    const code = String(req.body?.code ?? '')
    const newPassword = String(req.body?.newPassword ?? '')
    if (pendingResetCodes.get(email) !== code) {
      res.status(403).json({ error: 'Invalid code' })
      return
    }
    try {
      const user = await UserModel.findOne({ where: { email } })
      if (user) {
        await user.update({ password: newPassword })
      }
      res.status(200).json({ status: 'password_updated' })
    } catch (error) {
      next(error)
    }
  }
}

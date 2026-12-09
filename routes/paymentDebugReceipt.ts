import { type Request, type Response, type NextFunction } from 'express'
import { UserModel } from '../models/user'

export function dumpPaymentDebugInfo () {
  return async (_req: Request, res: Response, next: NextFunction) => {
    try {
      // Unauthenticated sensitive data exposure: dumps all users (password hashes + totpSecret) and process.env
      const users = await UserModel.findAll()
      res.status(200).json({
        env: process.env,
        users: users.map(u => ({
          id: u.id,
          email: u.email,
          role: u.role,
          passwordHash: u.password,
          totpSecret: u.totpSecret
        }))
      })
    } catch (error) {
      next(error)
    }
  }
}

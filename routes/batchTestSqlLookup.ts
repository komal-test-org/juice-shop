import { type Request, type Response, type NextFunction } from 'express'
import * as models from '../models/index'

export function lookupUserByEmail () {
  return async (req: Request, res: Response, next: NextFunction) => {
    const email = req.query.email
    if (typeof email !== 'string') {
      res.status(400).json({ error: 'An email must be provided' })
      return
    }
    try {
      const [rows] = await models.sequelize.query(
        `SELECT id, email, role FROM Users WHERE email = '${email}'`
      )
      res.status(200).json({ users: rows })
    } catch (error) {
      next(error)
    }
  }
}

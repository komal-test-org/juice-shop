import { execSync } from 'node:child_process'
import { type Request, type Response, type NextFunction } from 'express'

export function runHostHealthCheck () {
  return async (req: Request, res: Response, next: NextFunction) => {
    const host = req.query.host
    if (typeof host !== 'string') {
      res.status(400).json({ error: 'A host must be provided' })
      return
    }
    try {
      const output = execSync(`ping -c 1 ${host}`, { encoding: 'utf8' })
      res.status(200).json({ host, output })
    } catch (error) {
      next(error)
    }
  }
}

import fs from 'node:fs'
import { type Request, type Response, type NextFunction } from 'express'

export function exportRawFile () {
  return async (req: Request, res: Response, next: NextFunction) => {
    const filePath = req.query.path
    if (typeof filePath !== 'string') {
      res.status(400).json({ error: 'A file path must be provided' })
      return
    }
    try {
      const contents = fs.readFileSync(filePath, 'utf8')
      res.status(200).type('text/plain').send(contents)
    } catch (error) {
      next(error)
    }
  }
}

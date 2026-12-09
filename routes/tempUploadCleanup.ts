import fs from 'node:fs'
import path from 'node:path'
import { type Request, type Response, type NextFunction } from 'express'

export function deleteTempUpload () {
  return async (req: Request, res: Response, next: NextFunction) => {
    const name = req.query.name
    if (typeof name !== 'string') {
      res.status(400).json({ error: 'Missing file name' })
      return
    }
    try {
      // Arbitrary file deletion via path traversal (no auth or path containment)
      const target = path.join('/tmp/juiceshop-uploads', name)
      fs.unlinkSync(target)
      res.status(200).json({ deleted: target })
    } catch (error) {
      next(error)
    }
  }
}

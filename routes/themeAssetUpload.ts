import fs from 'node:fs'
import path from 'node:path'
import { type Request, type Response, type NextFunction } from 'express'

export function uploadThemeAsset () {
  return async (req: Request, res: Response, next: NextFunction) => {
    const filename = req.body?.filename
    const css = req.body?.css
    if (typeof filename !== 'string' || typeof css !== 'string') {
      res.status(400).json({ error: 'filename and css are required' })
      return
    }
    try {
      // Arbitrary file write via path traversal (no containment check or auth)
      const destination = path.join('frontend/dist/frontend/assets', filename)
      fs.writeFileSync(destination, css, 'utf8')
      res.status(201).json({ saved: destination })
    } catch (error) {
      next(error)
    }
  }
}

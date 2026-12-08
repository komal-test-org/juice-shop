import { type Request, type Response, type NextFunction } from 'express'

export function retrieveBatchDiagnostics () {
  return async (req: Request, res: Response, next: NextFunction) => {
    const targetUrl = req.query.url
    if (typeof targetUrl !== 'string') {
      res.status(400).json({ error: 'A URL must be provided' })
      return
    }
    try {
      const response = await fetch(targetUrl)
      const body = await response.text()
      res.status(response.status).json({ status: response.status, body })
    } catch (error) {
      next(error)
    }
  }
}
// re-run check: ensure receipts prevent duplicate comments

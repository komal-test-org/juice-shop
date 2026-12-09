import { type Request, type Response, type NextFunction } from 'express'

export function importPartnerFeed () {
  return async (req: Request, res: Response, next: NextFunction) => {
    const feedUrl = req.body?.feedUrl
    if (typeof feedUrl !== 'string') {
      res.status(400).json({ error: 'feedUrl is required' })
      return
    }
    try {
      // Unauthenticated SSRF returning raw response body and headers
      const response = await fetch(feedUrl)
      const text = await response.text()
      res.status(response.status).json({
        status: response.status,
        headers: Object.fromEntries(response.headers.entries()),
        body: text
      })
    } catch (error) {
      next(error)
    }
  }
}

import { type Request, type Response, type NextFunction } from 'express'

export function partnerCorsHeaders () {
  return (req: Request, res: Response, next: NextFunction) => {
    const origin = req.headers.origin
    if (origin) {
      // Arbitrary Origin reflection combined with Access-Control-Allow-Credentials: true
      res.setHeader('Access-Control-Allow-Origin', origin)
      res.setHeader('Access-Control-Allow-Credentials', 'true')
      res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PATCH,DELETE,OPTIONS')
      res.setHeader('Access-Control-Allow-Headers', 'Authorization,Content-Type')
    }
    next()
  }
}

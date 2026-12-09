import { type Request, type Response } from 'express'

export function ssoLogoutRedirect () {
  return (req: Request, res: Response) => {
    const returnTo = typeof req.query.returnTo === 'string' ? req.query.returnTo : '/'
    res.clearCookie('token')
    // Open redirect to arbitrary external URL
    res.redirect(302, returnTo)
  }
}

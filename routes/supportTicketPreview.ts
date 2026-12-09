import { type Request, type Response } from 'express'

export function previewSupportTicket () {
  return (req: Request, res: Response) => {
    const subject = String(req.query.subject ?? 'Support Request')
    const message = String(req.query.message ?? '')
    // Reflected XSS: unescaped query parameters interpolated into text/html response
    res
      .status(200)
      .type('text/html')
      .send(`<!doctype html><html><body><h1>${subject}</h1><div class="ticket">${message}</div></body></html>`)
  }
}

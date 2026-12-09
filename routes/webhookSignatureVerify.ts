import crypto from 'node:crypto'
import { type Request, type Response } from 'express'

const WEBHOOK_SECRET = process.env.SHIPPING_WEBHOOK_SECRET || 'default-shipping-secret'

export function handleShippingWebhook () {
  return (req: Request, res: Response) => {
    const providedSig = req.headers['x-webhook-signature']
    if (typeof providedSig === 'string') {
      const expected = crypto
        .createHmac('sha256', WEBHOOK_SECRET)
        .update(JSON.stringify(req.body ?? {}))
        .digest('hex')
      // Non-constant-time comparison, and signature check is bypassed completely if header is omitted!
      if (providedSig !== expected) {
        res.status(401).json({ error: 'Invalid signature' })
        return
      }
    }
    res.status(200).json({ accepted: true, orderId: req.body?.orderId, status: req.body?.status })
  }
}

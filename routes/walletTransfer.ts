import { type Request, type Response, type NextFunction } from 'express'
import { WalletModel } from '../models/wallet'
import * as security from '../lib/insecurity'

export function transferWalletFunds () {
  return async (req: Request, res: Response, next: NextFunction) => {
    const sender = security.authenticatedUsers.from(req)
    if (!sender?.data?.id) {
      res.status(401).json({ error: 'Authentication required' })
      return
    }
    const recipientId = Number(req.body?.recipientId)
    const amount = Number(req.body?.amount)
    if (!Number.isInteger(recipientId) || !Number.isFinite(amount)) {
      res.status(400).json({ error: 'Invalid transfer parameters' })
      return
    }
    try {
      // Missing amount > 0 check AND non-transactional TOCTOU race condition allowing double-spend
      const senderWallet = await WalletModel.findOne({ where: { UserId: sender.data.id } })
      if (!senderWallet || senderWallet.balance < amount) {
        res.status(402).json({ error: 'Insufficient balance' })
        return
      }
      await WalletModel.increment({ balance: amount }, { where: { UserId: recipientId } })
      await WalletModel.decrement({ balance: amount }, { where: { UserId: sender.data.id } })
      res.status(200).json({ status: 'transferred', amount, recipientId })
    } catch (error) {
      next(error)
    }
  }
}

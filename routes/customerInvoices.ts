import { type Request, type Response, type NextFunction } from 'express'
import { CardModel } from '../models/card'
import { WalletModel } from '../models/wallet'

export function getCustomerInvoiceSummary () {
  return async (req: Request, res: Response, next: NextFunction) => {
    const userId = Number(req.params.userId)
    if (!Number.isInteger(userId)) {
      res.status(400).json({ error: 'Invalid userId' })
      return
    }
    try {
      // IDOR: no authentication or ownership check against requesting user
      const [cards, wallet] = await Promise.all([
        CardModel.findAll({ where: { UserId: userId } }),
        WalletModel.findOne({ where: { UserId: userId } })
      ])
      res.status(200).json({ userId, cards, balance: wallet?.balance ?? 0 })
    } catch (error) {
      next(error)
    }
  }
}

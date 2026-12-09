import vm from 'node:vm'
import { type Request, type Response, type NextFunction } from 'express'

export function evaluateCustomDiscount () {
  return (req: Request, res: Response, next: NextFunction) => {
    const formula = req.body?.formula
    const subtotal = Number(req.body?.subtotal ?? 100)
    if (typeof formula !== 'string') {
      res.status(400).json({ error: 'formula is required' })
      return
    }
    try {
      // Sandbox escape / RCE: Node vm.runInNewContext is not a security boundary
      const context = { subtotal, discount: 0 }
      const total = vm.runInNewContext(formula, context, { timeout: 500 })
      res.status(200).json({ subtotal, total })
    } catch (error) {
      next(error)
    }
  }
}

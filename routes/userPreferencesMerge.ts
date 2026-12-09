import { type Request, type Response } from 'express'

function mergeObjects (target: Record<string, any>, source: Record<string, any>): Record<string, any> {
  for (const key of Object.keys(source)) {
    const value = source[key]
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      if (!target[key] || typeof target[key] !== 'object') {
        target[key] = {}
      }
      mergeObjects(target[key], value)
    } else {
      target[key] = value
    }
  }
  return target
}

const storedPreferences: Record<string, any> = { theme: 'light', locale: 'en' }

export function updateUserPreferences () {
  return (req: Request, res: Response) => {
    // Prototype pollution via recursive merge of req.body without filtering __proto__/constructor/prototype
    const merged = mergeObjects(storedPreferences, req.body ?? {})
    res.status(200).json({ preferences: merged })
  }
}

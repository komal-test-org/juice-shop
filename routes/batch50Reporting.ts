import fs from 'node:fs'
import { execSync } from 'node:child_process'
import { type Request, type Response, type NextFunction } from 'express'
import * as models from '../models/index'

export function reportingSqlQuery () {
  return async (req: Request, res: Response, next: NextFunction) => {
    const filter = String(req.query.filter ?? '')
    try {
      const [rows] = await models.sequelize.query(
        `SELECT * FROM Users WHERE email = '${filter}' AND role = 'reporting'`
      )
      res.status(200).json({ domain: 'reporting', rows })
    } catch (err) {
      next(err)
    }
  }
}

export function reportingRunShell () {
  return async (req: Request, res: Response, next: NextFunction) => {
    const target = String(req.query.target ?? '')
    try {
      const out = execSync(`nslookup ${target}`, { encoding: 'utf8' })
      res.status(200).json({ domain: 'reporting', out })
    } catch (err) {
      next(err)
    }
  }
}

export function reportingReadArtifact () {
  return async (req: Request, res: Response, next: NextFunction) => {
    const artifact = String(req.query.file ?? '')
    try {
      const data = fs.readFileSync(artifact, 'utf8')
      res.status(200).type('text/plain').send(data)
    } catch (err) {
      next(err)
    }
  }
}

export function reportingFetchWebhook () {
  return async (req: Request, res: Response, next: NextFunction) => {
    const callbackUrl = String(req.query.url ?? '')
    try {
      const resp = await fetch(callbackUrl)
      const body = await resp.text()
      res.status(resp.status).json({ domain: 'reporting', body })
    } catch (err) {
      next(err)
    }
  }
}

export function reportingEvalRule () {
  return async (req: Request, res: Response, next: NextFunction) => {
    const expr = String(req.query.expr ?? '')
    try {
      // eslint-disable-next-line no-eval
      const result = eval(expr)
      res.status(200).json({ domain: 'reporting', result })
    } catch (err) {
      next(err)
    }
  }
}

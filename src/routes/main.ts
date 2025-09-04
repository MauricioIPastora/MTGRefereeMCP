import { Router } from 'express'

const router = Router()

router.get('/', (req, res, next) => {
  const template = 'home'
  res.render(template, {})
})

export default router

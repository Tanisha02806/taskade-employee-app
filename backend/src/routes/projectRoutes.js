import { Router } from 'express'
import { listProjects, getProject } from '../controllers/projectController.js'
import { validateParams } from '../middleware/validate.js'
import { idParamSchema } from '../validators/idSchema.js'

// TEMPORARY: public until authentication is added in Phase 3
const router = Router()

router.get('/', listProjects)
router.get('/:id', validateParams(idParamSchema), getProject)

export default router
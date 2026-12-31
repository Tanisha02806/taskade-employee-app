import { AppError } from '../utils/AppError.js'

export const validateParams = (schema) => (req, res, next) => {
    const result = schema.safeParse(req.params)
    if (!result.success) throw new AppError(400, 'Invalid request')
    next()
}
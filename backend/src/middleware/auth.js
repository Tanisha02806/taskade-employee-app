import { AppError } from '../utils/AppError.js'

export function requireAuth(req, res, next) {
    if (!req.session.employeeId) throw new AppError(401, 'Please log in.')
    next()
}
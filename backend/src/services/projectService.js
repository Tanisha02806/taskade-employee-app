import { prisma } from '../config/prisma.js'
import { AppError } from '../utils/AppError.js'

function withProgress(project) {
  const total = project.tasks.length
  const done = project.tasks.filter((task) => task.status === 'COMPLETED').length
  return { ...project, progress: total ? Math.round((done / total) * 100) : 0 }
}

export async function findAll() {
  const projects = await prisma.project.findMany({ include: { tasks: true } })
  return projects.map(withProgress)
}

export async function findById(id) {
  const project = await prisma.project.findUnique({
    where: { id },
    include: { tasks: true },
  })
  if (!project) throw new AppError(404, 'Project not found')
  return withProgress(project)
}
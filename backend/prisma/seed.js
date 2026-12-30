import bcrypt from 'bcrypt'
import { prisma } from '../src/config/prisma.js'

if ((await prisma.employee.count()) === 0) {
  const inDays = (n) => new Date(Date.now() + n * 86400000)

  const employee = await prisma.employee.create({
    data: {
      name: 'Test Employee',
      email: 'employee@example.com',
      passwordHash: await bcrypt.hash('Password123', 12),
      jobTitle: 'Developer',
    },
  })

  await prisma.project.create({
    data: {
      name: 'Website Redesign',
      startDate: new Date(),
      endDate: inDays(30),
      members: { create: { employeeId: employee.id } },
      tasks: {
        create: [
          { title: 'Design home page', assigneeId: employee.id, status: 'COMPLETED', completedAt: new Date() },
          { title: 'Build login screen', assigneeId: employee.id, priority: 'HIGH', dueDate: inDays(5) },
        ],
      },
    },
  })
  console.log('Seed data added')
} else {
  console.log('Data already exists, skipping')
}

await prisma.$disconnect()
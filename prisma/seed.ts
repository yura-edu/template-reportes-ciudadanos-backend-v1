import 'dotenv/config'
import { PrismaClient } from '@prisma/client'
import * as bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const password = await bcrypt.hash('yura1234', 10)
  await prisma.user.upsert({
    where: { email: 'docente@miyura.com' },
    update: {},
    create: { email: 'docente@miyura.com', password, fullName: 'Docente Demo' },
  })

  const rows = [
    { title: 'Bache en Av. Principal', category: 'vialidad', latitude: -12.05, longitude: -77.04 },
    { title: 'Alumbrado apagado', category: 'alumbrado', latitude: -12.06, longitude: -77.03 },
    { title: 'Basura acumulada', category: 'limpieza', latitude: -12.04, longitude: -77.05 },
    { title: 'Semáforo dañado', category: 'vialidad', status: 'in_progress', latitude: -12.07, longitude: -77.02 },
    { title: 'Fuga de agua', category: 'agua', latitude: -12.03, longitude: -77.06 },
    { title: 'Parque sin mantenimiento', category: 'limpieza', status: 'resolved', latitude: -12.08, longitude: -77.01 },
  ]
  for (const data of rows) {
    await prisma.report.create({ data })
  }
  console.log('seed: ' + rows.length + ' reports + 1 user')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())

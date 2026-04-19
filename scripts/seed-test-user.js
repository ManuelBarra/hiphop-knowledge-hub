// Quick script to create a test user with verified email and premium access
/* eslint-disable @typescript-eslint/no-require-imports */
const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

const prisma = new PrismaClient()

async function main() {
  const email = 'test@hiphop.com'
  const password = 'Test1234'
  const hashedPassword = await bcrypt.hash(password, 12)

  // Upsert user
  const user = await prisma.user.upsert({
    where: { email },
    update: {
      password: hashedPassword,
      emailVerified: new Date(),
      isPremium: true,
    },
    create: {
      email,
      name: 'MC Test',
      password: hashedPassword,
      emailVerified: new Date(),
      isPremium: true,
      premiumSource: 'admin',
      role: 'user',
    },
  })

  // Ensure progress exists
  await prisma.userProgress.upsert({
    where: { userId: user.id },
    create: {
      userId: user.id,
      totalPoints: 0,
      currentStreak: 0,
      branches: {
        create: [
          { branchId: 'mcing', points: 0 },
          { branchId: 'djing', points: 0 },
          { branchId: 'breaking', points: 0 },
          { branchId: 'graffiti', points: 0 },
          { branchId: 'knowledge', points: 0 },
          { branchId: 'production', points: 0 },
        ],
      },
    },
    update: {},
  })

  console.log('✅ Usuario creado:')
  console.log(`   Email:    ${email}`)
  console.log(`   Password: ${password}`)
  console.log(`   Premium:  ✓`)
  console.log(`   ID:       ${user.id}`)
}

main()
  .catch((e) => { console.error(e); process.exit(1) })
  .finally(() => prisma.$disconnect())

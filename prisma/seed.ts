import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seeding...')

  // Create sample users
  console.log('Creating users...')
  const users = await Promise.all([
    prisma.user.upsert({
      where: { id: 'user1' },
      update: {},
      create: {
        id: 'user1',
        email: 'joao@example.com',
        name: 'João Silva',
      },
    }),
    prisma.user.upsert({
      where: { id: 'user2' },
      update: {},
      create: {
        id: 'user2',
        email: 'maria@example.com',
        name: 'Maria Santos',
      },
    }),
    prisma.user.upsert({
      where: { id: 'user3' },
      update: {},
      create: {
        id: 'user3',
        email: 'pedro@example.com',
        name: 'Pedro Costa',
      },
    }),
  ])

  console.log(`✅ Created ${users.length} users`)

  // Create sample notifications
  console.log('Creating notifications...')
  const notifications = await Promise.all([
    prisma.notification.upsert({
      where: { id: 'notif1' },
      update: {},
      create: {
        id: 'notif1',
        title: 'Você foi marcado!',
        message: 'João Silva te marcou em um comentário no projeto "Sistema de Vendas"',
        type: 'MENTION',
        isRead: false,
        userId: 'user2',
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
        metadata: {
          link: '/projects/sistema-vendas',
          mentionedBy: 'João Silva',
        },
      },
    }),
    prisma.notification.upsert({
      where: { id: 'notif2' },
      update: {},
      create: {
        id: 'notif2',
        title: 'Novo ticket aberto',
        message: 'Ticket #1234 foi aberto: "Problema no login"',
        type: 'TICKET',
        isRead: false,
        userId: 'user1',
        createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hour ago
        metadata: {
          ticketId: '1234',
          priority: 'high',
          link: '/tickets/1234',
        },
      },
    }),
    prisma.notification.upsert({
      where: { id: 'notif3' },
      update: {},
      create: {
        id: 'notif3',
        title: 'Plano expirando',
        message: 'Seu plano Pro vence em 3 dias. Renove agora!',
        type: 'PLAN_EXPIRY',
        isRead: true,
        userId: 'user1',
        createdAt: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
        metadata: {
          planType: 'Pro',
          daysLeft: 3,
          renewLink: '/billing',
        },
      },
    }),
    prisma.notification.upsert({
      where: { id: 'notif4' },
      update: {},
      create: {
        id: 'notif4',
        title: 'Nova funcionalidade!',
        message: 'Agora você pode exportar relatórios em PDF',
        type: 'SYSTEM',
        isRead: false,
        userId: 'user1',
        createdAt: new Date(Date.now() - 10 * 60 * 1000), // 10 minutes ago
        metadata: {
          feature: 'pdf-export',
          link: '/features/pdf-export',
        },
      },
    }),
    prisma.notification.upsert({
      where: { id: 'notif5' },
      update: {},
      create: {
        id: 'notif5',
        title: 'Campanha especial',
        message: 'Desconto de 50% em todos os planos até sexta-feira!',
        type: 'CAMPAIGN',
        isRead: false,
        userId: null, // Mass notification
        createdAt: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
        metadata: {
          discount: '50%',
          validUntil: '2024-01-19',
          link: '/pricing',
        },
      },
    }),
  ])

  console.log(`✅ Created ${notifications.length} notifications`)
  console.log('🎉 Database seeding completed successfully!')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error('❌ Error during seeding:', e)
    await prisma.$disconnect()
    process.exit(1)
  })

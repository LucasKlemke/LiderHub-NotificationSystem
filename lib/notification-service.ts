import { prisma } from "@/lib/db"
import type { NotificationType } from "@prisma/client"

export interface CreateNotificationData {
  title: string
  message: string
  type: NotificationType
  userId?: string
  scheduledAt?: Date
  metadata?: any
}

export class NotificationService {
  // Create a single notification
  static async create(data: CreateNotificationData) {
    return await prisma.notification.create({
      data: {
        ...data,
        sentAt: data.scheduledAt ? null : new Date(),
      },
    })
  }

  // Create mass notification for all users
  static async createMassNotification(data: Omit<CreateNotificationData, "userId">) {
    return await prisma.notification.create({
      data: {
        ...data,
        userId: null,
        sentAt: data.scheduledAt ? null : new Date(),
      },
    })
  }

  // Get notifications for a user
  static async getForUser(
    userId: string,
    options: {
      page?: number
      limit?: number
      unreadOnly?: boolean
    } = {},
  ) {
    const { page = 1, limit = 10, unreadOnly = false } = options
    const skip = (page - 1) * limit

    const where = {
      OR: [{ userId: userId }, { userId: null }],
      ...(unreadOnly && { isRead: false }),
    }

    const [notifications, total, unreadCount] = await Promise.all([
      prisma.notification.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
      }),
      prisma.notification.count({ where }),
      prisma.notification.count({
        where: {
          OR: [{ userId: userId }, { userId: null }],
          isRead: false,
        },
      }),
    ])

    return {
      notifications,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
      unreadCount,
    }
  }

  // Mark notification as read
  static async markAsRead(notificationId: string) {
    return await prisma.notification.update({
      where: { id: notificationId },
      data: { isRead: true },
    })
  }

  // Mark all notifications as read for a user
  static async markAllAsRead(userId: string) {
    return await prisma.notification.updateMany({
      where: {
        OR: [{ userId: userId }, { userId: null }],
        isRead: false,
      },
      data: { isRead: true },
    })
  }

  // Transactional notification helpers
  static async createMentionNotification(mentionedUserId: string, mentionedBy: string, context: string) {
    return this.create({
      title: "Você foi marcado!",
      message: `${mentionedBy} te marcou em ${context}`,
      type: "MENTION",
      userId: mentionedUserId,
      metadata: {
        mentionedBy,
        context,
        link: `/notifications`,
      },
    })
  }

  static async createTicketNotification(userId: string, ticketId: string, title: string) {
    return this.create({
      title: "Novo ticket aberto",
      message: `Ticket #${ticketId} foi aberto: "${title}"`,
      type: "TICKET",
      userId,
      metadata: {
        ticketId,
        link: `/tickets/${ticketId}`,
      },
    })
  }

  static async createPlanExpiryNotification(userId: string, planType: string, daysLeft: number) {
    return this.create({
      title: "Plano expirando",
      message: `Seu plano ${planType} vence em ${daysLeft} dias. Renove agora!`,
      type: "PLAN_EXPIRY",
      userId,
      metadata: {
        planType,
        daysLeft,
        renewLink: "/billing",
      },
    })
  }
}

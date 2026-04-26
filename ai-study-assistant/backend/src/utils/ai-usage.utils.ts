import { prisma } from '../index';

const PLAN_LIMITS = {
  FREE: {
    chat: 20, // messages per day
    notes: 0, // basic only
    habits: 0,
    attendance: 0
  },
  PRO: {
    chat: -1, // unlimited
    notes: -1,
    habits: -1,
    attendance: -1
  },
  PREMIUM: {
    chat: -1,
    notes: -1,
    habits: -1,
    attendance: -1
  }
};

export async function checkAIUsage(userId: string, feature: string, plan: string): Promise<boolean> {
  const limit = PLAN_LIMITS[plan as keyof typeof PLAN_LIMITS]?.[feature as keyof typeof PLAN_LIMITS.FREE];

  if (limit === -1) return true; // unlimited
  if (limit === 0) return false; // not allowed

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const usage = await prisma.aIUsage.findMany({
    where: {
      userId,
      feature,
      date: today
    }
  });

  const totalUsed = usage.reduce((sum, record) => sum + record.tokensUsed, 0);

  return totalUsed < limit;
}

export async function recordAIUsage(userId: string, feature: string, tokensUsed: number): Promise<void> {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  await prisma.aIUsage.upsert({
    where: {
      userId_feature_date: {
        userId,
        feature,
        date: today
      }
    },
    update: {
      tokensUsed: {
        increment: tokensUsed
      }
    },
    create: {
      userId,
      feature,
      tokensUsed,
      date: today
    }
  });
}
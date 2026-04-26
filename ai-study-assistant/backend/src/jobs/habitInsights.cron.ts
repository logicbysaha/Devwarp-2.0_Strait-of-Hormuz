import cron from 'node-cron';
import { prisma } from '../index';
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

// Run every Sunday at 8 AM
export const startHabitInsightsCron = () => {
  cron.schedule('0 8 * * 0', async () => {
    console.log('Running habit insights cron job...');

    try {
      const users = await prisma.user.findMany({
        include: {
          habits: {
            include: {
              completions: {
                where: {
                  completedAt: {
                    gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) // Last 7 days
                  }
                }
              }
            }
          }
        }
      });

      for (const user of users) {
        for (const habit of user.habits) {
          const completions = habit.completions.length;
          const insight = await generateHabitInsight(habit.name, completions);

          // In a real implementation, you'd send this via email or notification
          console.log(`Habit insight for ${user.email}: ${habit.name} - ${insight}`);
        }
      }
    } catch (error) {
      console.error('Habit insights cron error:', error);
    }
  });
};

async function generateHabitInsight(habitName: string, completions: number): Promise<string> {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `Analyze this habit completion data and provide a brief insight:
Habit: ${habitName}
Completions in last 7 days: ${completions}/7

Provide a short, encouraging insight about their progress.`;

    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (error) {
    console.error('Generate habit insight error:', error);
    return `You completed ${habitName} ${completions} times this week.`;
  }
}
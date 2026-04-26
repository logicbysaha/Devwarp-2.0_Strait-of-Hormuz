import { Request, Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth.middleware';
import { prisma } from '../index';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { checkAIUsage, recordAIUsage } from '../utils/ai-usage.utils';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export const chatController = {
  async getChatSessions(req: AuthenticatedRequest, res: Response) {
    try {
      const sessions = await prisma.chatSession.findMany({
        where: { userId: req.user!.clerkId },
        orderBy: { createdAt: 'desc' },
        include: {
          _count: {
            select: { messages: true }
          }
        }
      });

      res.json({
        success: true,
        data: sessions
      });
    } catch (error) {
      console.error('Get chat sessions error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to fetch chat sessions'
      });
    }
  },

  async createChatSession(req: AuthenticatedRequest, res: Response) {
    try {
      const { title } = req.body;

      const session = await prisma.chatSession.create({
        data: {
          userId: req.user!.clerkId,
          title: title || 'New Chat'
        }
      });

      res.json({
        success: true,
        data: session
      });
    } catch (error) {
      console.error('Create chat session error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to create chat session'
      });
    }
  },

  async sendMessage(req: AuthenticatedRequest, res: Response) {
    try {
      const { sessionId } = req.params;
      const { message } = req.body;

      // Check AI usage limits
      const canUse = await checkAIUsage(req.user!.clerkId, 'chat', req.user!.plan);
      if (!canUse) {
        return res.status(403).json({
          success: false,
          error: 'AI usage limit exceeded. Upgrade your plan.'
        });
      }

      // Save user message
      await prisma.chatMessage.create({
        data: {
          sessionId,
          role: 'USER',
          content: message
        }
      });

      // Get conversation history
      const messages = await prisma.chatMessage.findMany({
        where: { sessionId },
        orderBy: { createdAt: 'asc' },
        take: 20
      });

      // Prepare context for AI
      const systemPrompt = `You are an intelligent study assistant helping a student.
Their subjects: ${req.user!.subjects.join(', ')}
Current date: ${new Date().toISOString().split('T')[0]}
Respond clearly, use examples, suggest resources when helpful.
Keep responses concise unless asked to elaborate.`;

      const history = messages.map(msg => ({
        role: msg.role.toLowerCase(),
        parts: [{ text: msg.content }]
      }));

      // Generate AI response
      const model = req.user!.plan === 'PREMIUM' ? genAI.getGenerativeModel({ model: 'gemini-1.5-pro' }) : genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

      const chat = model.startChat({
        history: [{ role: 'user', parts: [{ text: systemPrompt }] }, ...history.slice(0, -1)]
      });

      const result = await chat.sendMessage(message);
      const aiResponse = result.response.text();

      // Save AI response
      const aiMessage = await prisma.chatMessage.create({
        data: {
          sessionId,
          role: 'ASSISTANT',
          content: aiResponse,
          tokenCount: Math.ceil(aiResponse.length / 4) // Rough estimate
        }
      });

      // Record AI usage
      await recordAIUsage(req.user!.clerkId, 'chat', aiMessage.tokenCount);

      res.json({
        success: true,
        data: aiMessage
      });
    } catch (error) {
      console.error('Send message error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to send message'
      });
    }
  },

  async getMessages(req: AuthenticatedRequest, res: Response) {
    try {
      const { sessionId } = req.params;

      const messages = await prisma.chatMessage.findMany({
        where: { sessionId },
        orderBy: { createdAt: 'asc' }
      });

      res.json({
        success: true,
        data: messages
      });
    } catch (error) {
      console.error('Get messages error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to fetch messages'
      });
    }
  },

  async deleteChatSession(req: AuthenticatedRequest, res: Response) {
    try {
      const { sessionId } = req.params;

      await prisma.chatSession.delete({
        where: { id: sessionId }
      });

      res.json({
        success: true,
        message: 'Chat session deleted'
      });
    } catch (error) {
      console.error('Delete chat session error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to delete chat session'
      });
    }
  }
};
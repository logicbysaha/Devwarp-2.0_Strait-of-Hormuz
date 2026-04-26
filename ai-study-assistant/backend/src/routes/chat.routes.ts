import { Router } from 'express';
import { AuthenticatedRequest } from '../middleware/auth.middleware';
import { chatController } from '../controllers/chat.controller';

const router = Router();

// Get user's chat sessions
router.get('/sessions', async (req: AuthenticatedRequest, res) => {
  await chatController.getChatSessions(req, res);
});

// Create new chat session
router.post('/sessions', async (req: AuthenticatedRequest, res) => {
  await chatController.createChatSession(req, res);
});

// Send message and get AI response
router.post('/sessions/:sessionId/messages', async (req: AuthenticatedRequest, res) => {
  await chatController.sendMessage(req, res);
});

// Get messages for a session
router.get('/sessions/:sessionId/messages', async (req: AuthenticatedRequest, res) => {
  await chatController.getMessages(req, res);
});

// Delete chat session
router.delete('/sessions/:sessionId', async (req: AuthenticatedRequest, res) => {
  await chatController.deleteChatSession(req, res);
});

export default router;
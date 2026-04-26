import { Router } from 'express';
import { AuthenticatedRequest } from '../middleware/auth.middleware';

const router = Router();

// Get user's notes
router.get('/', async (req: AuthenticatedRequest, res) => {
  // TODO: Implement
  res.json({ success: true, data: [] });
});

// Create note
router.post('/', async (req: AuthenticatedRequest, res) => {
  // TODO: Implement
  res.json({ success: true });
});

// Update note
router.put('/:id', async (req: AuthenticatedRequest, res) => {
  // TODO: Implement
  res.json({ success: true });
});

// Delete note
router.delete('/:id', async (req: AuthenticatedRequest, res) => {
  // TODO: Implement
  res.json({ success: true });
});

export default router;
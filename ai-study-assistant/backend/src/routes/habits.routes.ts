import { Router } from 'express';
import { AuthenticatedRequest } from '../middleware/auth.middleware';

const router = Router();

// Get user's habits
router.get('/', async (req: AuthenticatedRequest, res) => {
  // TODO: Implement
  res.json({ success: true, data: [] });
});

// Create habit
router.post('/', async (req: AuthenticatedRequest, res) => {
  // TODO: Implement
  res.json({ success: true });
});

// Update habit
router.put('/:id', async (req: AuthenticatedRequest, res) => {
  // TODO: Implement
  res.json({ success: true });
});

// Delete habit
router.delete('/:id', async (req: AuthenticatedRequest, res) => {
  // TODO: Implement
  res.json({ success: true });
});

// Complete habit
router.post('/:id/complete', async (req: AuthenticatedRequest, res) => {
  // TODO: Implement
  res.json({ success: true });
});

export default router;
import { Request, Response, NextFunction } from 'express';
import { AuthenticatedRequest } from './auth.middleware';

export const planCheckMiddleware = (requiredPlans: string[]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ success: false, error: 'Unauthorized' });
    }

    if (!requiredPlans.includes(req.user.plan)) {
      return res.status(403).json({
        success: false,
        error: 'This feature requires a higher plan. Please upgrade.'
      });
    }

    next();
  };
};
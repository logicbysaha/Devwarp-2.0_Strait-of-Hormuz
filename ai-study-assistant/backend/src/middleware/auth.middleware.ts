import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '@clerk/clerk-sdk-node';

export interface AuthenticatedRequest extends Request {
  user?: {
    clerkId: string;
    plan: string;
    subjects: string[];
  };
}

export const authMiddleware = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({
        success: false,
        error: 'Authorization header missing or invalid'
      });
      return;
    }

    const token = authHeader.substring(7);
    const payload = await verifyToken(token, {
      secretKey: process.env.CLERK_SECRET_KEY!,
      issuer: 'https://clerk.your-domain.com' // Update with your Clerk issuer
    });

    if (!payload.sub) {
      res.status(401).json({
        success: false,
        error: 'Invalid token'
      });
      return;
    }

    // Get user from database
    const { prisma } = await import('../index');
    const user = await prisma.user.findUnique({
      where: { clerkId: payload.sub }
    });

    if (!user) {
      res.status(404).json({
        success: false,
        error: 'User not found'
      });
      return;
    }

    req.user = {
      clerkId: user.clerkId,
      plan: user.plan,
      subjects: JSON.parse(user.subjects)
    };

    next();
  } catch (error) {
    console.error('Auth middleware error:', error);
    res.status(401).json({
      success: false,
      error: 'Authentication failed'
    });
  }
};
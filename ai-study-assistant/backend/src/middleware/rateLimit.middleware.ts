import rateLimit from 'express-rate-limit';

export const createRateLimit = (windowMs: number, max: number, message: string) => {
  return rateLimit({
    windowMs,
    max,
    message: { success: false, error: message },
    standardHeaders: true,
    legacyHeaders: false,
  });
};

// General API rate limit
export const apiLimiter = createRateLimit(15 * 60 * 1000, 100, 'Too many requests');

// AI requests rate limit
export const aiLimiter = createRateLimit(60 * 1000, 10, 'Too many AI requests');
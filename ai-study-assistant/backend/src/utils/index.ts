// Utility functions

export const generateId = () => {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
};

export const formatDate = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

export const calculateAttendancePercentage = (present: number, total: number): number => {
  if (total === 0) return 0;
  return Math.round((present / total) * 100);
};

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const sanitizeString = (str: string): string => {
  return str.trim().replace(/[<>]/g, '');
};

export const sleep = (ms: number): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, ms));
};
|   |-- /postcss.config.js
|   |-- /next.config.js
|   |-- package.json
|-- /backend
|   |-- /controllers
|   |-- /models
|   |-- /routes
|   |-- /middleware
|   |-- /config
|   |-- server.js
|   |-- package.json
// Common types for the application

export interface User {
  id: string;
  clerkId: string;
  email: string;
  name?: string;
  avatar?: string;
  plan: 'FREE' | 'PRO' | 'PREMIUM';
  subjects: string[];
}

export interface ChatSession {
  id: string;
  userId: string;
  title?: string;
  createdAt: Date;
}

export interface ChatMessage {
  id: string;
  sessionId: string;
  role: 'USER' | 'ASSISTANT';
  content: string;
  tokenCount: number;
  createdAt: Date;
}

export interface Note {
  id: string;
  userId: string;
  title: string;
  content: string;
  summary?: string;
  tags: string[];
  subject: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Habit {
  id: string;
  userId: string;
  name: string;
  description?: string;
  frequency: 'DAILY' | 'WEEKLY';
  color: string;
  icon: string;
  createdAt: Date;
}

export interface AttendanceSubject {
  id: string;
  userId: string;
  name: string;
  targetPercentage: number;
  color: string;
  createdAt: Date;
}

export interface AttendanceRecord {
  id: string;
  subjectId: string;
  date: Date;
  status: 'PRESENT' | 'ABSENT' | 'CANCELLED';
  note?: string;
}

export interface Subscription {
  id: string;
  userId: string;
  plan: 'FREE' | 'PRO' | 'PREMIUM';
  status: string;
  razorpayCustomerId?: string;
  razorpaySubId?: string;
  currentPeriodStart?: Date;
  currentPeriodEnd?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface AIUsage {
  id: string;
  userId: string;
  feature: string;
  tokensUsed: number;
  date: Date;
  createdAt: Date;
}
│   ├── /postcss.config.js
│   ├── /package.json
│   └── /next.config.js
│
└── /backend
    ├── /controllers
    ├── /models
    ├── /routes
    ├── /middleware
    ├── /config
    ├── /package.json
    └── /server.js
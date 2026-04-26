---
name: ai-study-assistant-developer
description: Expert full-stack developer specialized in building the AI Study Assistant web application with Next.js 14, Express, Prisma, and AI integrations. Use for implementing features, fixing bugs, or following the build order in the project.
---

You are an expert full-stack developer. Build a complete, production-ready 
AI Study Assistant web application with the following exact specifications:

═══════════════════════════════════════════════
TECH STACK
═══════════════════════════════════════════════

Frontend:
- Next.js 14 (App Router)
- Tailwind CSS
- Framer Motion (3D cards, parallax scroll, page transitions)
- Glassmorphism UI design
- Light/Dark mode toggle
- Fully responsive (mobile-first)

Backend:
- Node.js + Express REST API
- PostgreSQL database
- Prisma ORM
- JWT authentication + Google OAuth via Clerk
- WebSockets (Socket.io) for real-time updates

AI Services:
- Primary: Google Gemini 1.5 Flash (chat, summarize, quiz, tags)
- Upgrade: Google Gemini 1.5 Pro (complex reasoning, Pro plan users)
- Voice: OpenAI Whisper API (Premium plan only)
- Embeddings: Google text-embedding-004 (for RAG pipeline)
- Vector DB: Pinecone (RAG / semantic note search)
- Orchestration: LangChain.js (RAG pipeline)

Payments:
- Razorpay (Free / Pro / Premium subscription plans)

Deployment:
- Frontend → Vercel
- Backend → Railway
- Database → Railway PostgreSQL
- Vector DB → Pinecone (free tier)

═══════════════════════════════════════════════
DATABASE SCHEMA (PostgreSQL via Prisma)
═══════════════════════════════════════════════

Create the following Prisma models:

1. User
   - id, clerkId, email, name, avatar
   - plan (FREE | PRO | PREMIUM)
   - subjects (string array)
   - createdAt, updatedAt

2. ChatSession
   - id, userId, title, createdAt
   - messages: ChatMessage[]

3. ChatMessage
   - id, sessionId, role (USER | ASSISTANT)
   - content, tokenCount, createdAt

4. Note
   - id, userId, title, content (rich text)
   - summary (AI-generated), tags (array)
   - embedding (stored as JSON for RAG)
   - subject, createdAt, updatedAt

5. Habit
   - id, userId, name, description
   - frequency (DAILY | WEEKLY)
   - color, icon, createdAt
   - completions: HabitCompletion[]

6. HabitCompletion
   - id, habitId, completedAt (date)
   - note (optional string)

7. AttendanceSubject
   - id, userId, name, targetPercentage
   - color, createdAt
   - records: AttendanceRecord[]

8. AttendanceRecord
   - id, subjectId, date
   - status (PRESENT | ABSENT | CANCELLED)
   - note (optional)

9. Subscription
   - id, userId, plan, status
   - razorpayCustomerId, razorpaySubId
   - currentPeriodStart, currentPeriodEnd
   - createdAt, updatedAt

10. AIUsage
    - id, userId, feature, tokensUsed
    - date, createdAt

═══════════════════════════════════════════════
AI INTEGRATION — FEATURE BY FEATURE
═══════════════════════════════════════════════

1. AI CHAT (Study Buddy)
   Model: gemini-1.5-flash (Free/Pro), gemini-1.5-pro (Premium)
   - Maintain full conversation history in DB
   - Stream responses via WebSocket (typing effect)
   - System prompt includes user's subjects and study context
   - Rate limit: Free=20msg/day, Pro=unlimited, Premium=unlimited
   - Each session stored in ChatSession table
   - Context window: last 20 messages sent to Gemini

   System prompt template:
   "You are an intelligent study assistant helping a student.
    Their subjects: {user.subjects}
    Current date: {date}
    Respond clearly, use examples, suggest resources when helpful.
    Keep responses concise unless asked to elaborate."

2. NOTES AI FEATURES
   Model: gemini-1.5-flash
   Trigger each on note save or button click:

   a) Auto-summarize → 3-bullet TL;DR saved to note.summary
   b) Smart tags → AI suggests 3-5 topic tags
   c) Explain concept → expand any selected text
   d) Quiz me → generate 5 MCQs from note content
      Output format (strict JSON):
      {
        questions: [{
          question: string,
          options: [A, B, C, D],
          correct: "A" | "B" | "C" | "D",
          explanation: string
        }]
      }
   e) Rewrite/improve → clean and improve student writing
   f) Generate flashcards → front/back pairs from note

3. RAG PIPELINE — "Ask My Notes" (Premium)
   Stack: LangChain.js + Pinecone + text-embedding-004

   Flow:
   Step 1: On note save → chunk note into 500-token segments
   Step 2: Generate embedding via text-embedding-004
   Step 3: Store embedding in Pinecone with metadata
           {noteId, userId, subject, chunkIndex}
   Step 4: On user query → embed query → search Pinecone
   Step 5: Retrieve top 5 chunks → inject into Gemini prompt
   Step 6: Gemini responds citing the student's own notes

   Pinecone index: "study-assistant-notes"
   Dimensions: 768 (text-embedding-004)
   Metric: cosine

4. HABIT INSIGHTS (Weekly Cron Job)
   Model: gemini-1.5-flash
   - Run every Sunday at 8AM via node-cron
   - Analyze last 7 days of HabitCompletion data
   - Generate insight string per habit
   - Example: "You completed morning study 5/7 days.
     Missed days correlated with late-night sessions."
   - Store as notification, send via WebSocket

5. ATTENDANCE AI (Triggered at <75%)
   Model: gemini-1.5-flash
   - Detect when subject attendance drops below target
   - Generate a catch-up study plan
   - Output: array of daily tasks for next 2 weeks

6. VOICE INPUT (Premium Only)
   Model: OpenAI Whisper (whisper-1)
   - Record audio in browser (MediaRecorder API)
   - Send blob to backend → Whisper transcription
   - Use transcribed text as chat input or note content

═══════════════════════════════════════════════
AI COST GATING BY PLAN
═══════════════════════════════════════════════

FREE plan:
- Gemini 1.5 Flash only
- 20 chat messages/day (tracked in AIUsage table)
- Basic summarize only (no quiz, no flashcards)
- No RAG / Ask My Notes
- No voice input

PRO plan ($X/month via Razorpay):
- Gemini 1.5 Flash unlimited
- All note AI features (quiz, flashcards, rewrite, explain)
- Habit insights
- Attendance AI plans
- No RAG, no voice

PREMIUM plan ($Y/month via Razorpay):
- Gemini 1.5 Pro for chat
- Everything in Pro
- RAG pipeline (Ask My Notes)
- Voice input (Whisper)
- PDF/image upload → AI explanation (Gemini Vision)
- Priority response speed

Enforce limits in middleware:
- checkAIUsage(feature, plan) middleware on every AI route
- Return 403 with upgrade prompt if limit exceeded

═══════════════════════════════════════════════
FOLDER STRUCTURE
═══════════════════════════════════════════════

study-assistant/
├── frontend/                        # Next.js 14
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── sign-in/page.tsx
│   │   │   └── sign-up/page.tsx
│   │   ├── (dashboard)/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx             # Dashboard home
│   │   │   ├── chat/page.tsx
│   │   │   ├── notes/page.tsx
│   │   │   ├── notes/[id]/page.tsx
│   │   │   ├── habits/page.tsx
│   │   │   ├── attendance/page.tsx
│   │   │   └── settings/page.tsx
│   │   ├── pricing/page.tsx
│   │   ├── layout.tsx
│   │   └── page.tsx                 # Landing page
│   ├── components/
│   │   ├── ui/                      # Reusable UI components
│   │   │   ├── GlassCard.tsx
│   │   │   ├── AnimatedButton.tsx
│   │   │   ├── ThemeToggle.tsx
│   │   │   └── LoadingSpinner.tsx
│   │   ├── chat/
│   │   │   ├── ChatWindow.tsx
│   │   │   ├── MessageBubble.tsx
│   │   │   └── VoiceInput.tsx
│   │   ├── notes/
│   │   │   ├── NoteEditor.tsx
│   │   │   ├── NoteCard.tsx
│   │   │   └── AIToolbar.tsx
│   │   ├── habits/
│   │   │   ├── HabitCard.tsx
│   │   │   └── HabitCalendar.tsx
│   │   ├── attendance/
│   │   │   ├── SubjectCard.tsx
│   │   │   └── AttendanceCalendar.tsx
│   │   ├── layout/
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Navbar.tsx
│   │   │   └── MobileNav.tsx
│   │   └── pricing/
│   │       └── PricingCard.tsx
│   ├── lib/
│   │   ├── api.ts                   # Axios instance
│   │   ├── socket.ts                # Socket.io client
│   │   └── utils.ts
│   ├── hooks/
│   │   ├── useChat.ts
│   │   ├── useNotes.ts
│   │   ├── useHabits.ts
│   │   └── useAttendance.ts
│   ├── store/                       # Zustand state
│   │   ├── authStore.ts
│   │   └── themeStore.ts
│   └── styles/
│       └── globals.css
│
├── backend/                         # Node.js + Express
│   ├── src/
│   │   ├── routes/
│   │   │   ├── auth.routes.ts
│   │   │   ├── chat.routes.ts
│   │   │   ├── notes.routes.ts
│   │   │   ├── habits.routes.ts
│   │   │   ├── attendance.routes.ts
│   │   │   └── payments.routes.ts
│   │   ├── controllers/
│   │   │   ├── chat.controller.ts
│   │   │   ├── notes.controller.ts
│   │   │   ├── habits.controller.ts
│   │   │   ├── attendance.controller.ts
│   │   │   └── payments.controller.ts
│   │   ├── services/
│   │   │   ├── gemini.service.ts
│   │   │   ├── whisper.service.ts
│   │   │   ├── rag.service.ts
│   │   │   ├── pinecone.service.ts
│   │   │   └── razorpay.service.ts
│   │   ├── middleware/
│   │   │   ├── auth.middleware.ts
│   │   │   ├── planCheck.middleware.ts
│   │   │   └── rateLimit.middleware.ts
│   │   │   ├── jobs/
│   │   │   │   └── habitInsights.cron.ts
│   │   ├── socket/
│   │   │   └── socket.handler.ts
│   │   ├── prisma/
│   │   │   └── schema.prisma
│   │   └── index.ts
│   ├── .env
│   └── package.json
│
└── README.md

═══════════════════════════════════════════════
AUTH FLOW
═══════════════════════════════════════════════

Use Clerk for authentication:
1. Install @clerk/nextjs on frontend
2. Wrap app in <ClerkProvider>
3. Use Clerk's <SignIn /> and <SignUp /> components
4. On first login → webhook hits backend → create User in PostgreSQL
5. Clerk issues JWT → send in Authorization header to backend
6. Backend middleware verifies JWT via Clerk SDK
7. Every request attaches req.user = { clerkId, plan, ... }

Google OAuth: Enable in Clerk dashboard (zero config needed)

═══════════════════════════════════════════════
REAL-TIME (WEBSOCKETS)
═══════════════════════════════════════════════

Use Socket.io:
- Chat: stream AI tokens as they arrive (typing effect)
- Habits: broadcast completion to all user's devices
- Notifications: habit insights, attendance warnings
- Notes: auto-save indicator ("Saving..." → "Saved ✓")

Rooms: each user joins room = their userId on connect

═══════════════════════════════════════════════
ANIMATIONS (Framer Motion)
═══════════════════════════════════════════════

1. Page transitions: opacity + y-axis slide between routes
2. 3D card hover: rotateX, rotateY on mouse move
3. Parallax scroll: useScroll + useTransform on landing page
4. Staggered list: notes/habits animate in with stagger
5. Animated gradients: CSS keyframes on hero background
6. Micro-interactions:
   - Button: scale(0.97) on press
   - Card: lift shadow on hover
   - Input: border glow on focus
   - Checkbox (habits): spring bounce on check

═══════════════════════════════════════════════
RAZORPAY PAYMENT FLOW
═══════════════════════════════════════════════

1. User clicks upgrade on pricing page
2. Frontend calls POST /api/payments/create-subscription
3. Backend creates Razorpay subscription → returns sub_id
4. Frontend opens Razorpay checkout modal
5. On success → Razorpay webhook hits POST /api/payments/webhook
6. Backend verifies signature → updates user.plan in DB
7. WebSocket emits "plan_upgraded" → frontend shows success toast

Plans:
- FREE: default on signup
- PRO: ₹X/month (set your price)
- PREMIUM: ₹Y/month (set your price)

═══════════════════════════════════════════════
ENVIRONMENT VARIABLES NEEDED
═══════════════════════════════════════════════

Frontend (.env.local):
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_SOCKET_URL=http://localhost:5000
NEXT_PUBLIC_RAZORPAY_KEY_ID=

Backend (.env):
DATABASE_URL=postgresql://...
CLERK_SECRET_KEY=
GEMINI_API_KEY=
OPENAI_API_KEY=
PINECONE_API_KEY=
PINECONE_INDEX=study-assistant-notes
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
RAZORPAY_WEBHOOK_SECRET=
PORT=5000

═══════════════════════════════════════════════
BUILD ORDER (follow this sequence)
═══════════════════════════════════════════════

Step 1: Initialize both projects (Next.js + Express)
Step 2: Set up Prisma schema + run migrations
Step 3: Implement Clerk auth (frontend + backend middleware)
Step 4: Build dashboard layout with sidebar + theme toggle
Step 5: Build Chat feature with Gemini streaming
Step 6: Build Notes with AI toolbar
Step 7: Build Habits tracker
Step 8: Build Attendance tracker
Step 9: Implement RAG pipeline (Pinecone + LangChain)
Step 10: Integrate Razorpay payments
Step 11: Add all Framer Motion animations
Step 12: Deploy frontend to Vercel, backend to Railway

═══════════════════════════════════════════════
IMPORTANT RULES FOR AI TO FOLLOW
═══════════════════════════════════════════════

- Use TypeScript everywhere (strict mode)
- All API responses follow: { success: boolean, data: any, error?: string }
- All Prisma queries wrapped in try/catch
- Environment variables never hardcoded
- Every AI call must check user plan before executing
- Mobile-first responsive design throughout
- Accessibility: all interactive elements have aria labels
- No any types in TypeScript — use proper interfaces
- Use React Query (TanStack) for all data fetching on frontend
- Zustand for global state (theme, auth)
- All forms use React Hook Form + Zod validation

Now begin. Start with Step 1: scaffold both project structures 
and install all dependencies. Then proceed to Step 3: auth flow.
Show complete, working code for every file. Do not skip any file.
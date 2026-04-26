import { Server, Socket } from 'socket.io';
import { prisma } from '../index';

export function setupSocketHandlers(io: Server) {
  io.on('connection', (socket: Socket) => {
    console.log('User connected:', socket.id);

    // Join user's room
    socket.on('join', (userId: string) => {
      socket.join(userId);
      console.log(`User ${userId} joined room`);
    });

    // Chat streaming
    socket.on('chat:stream', (data: { sessionId: string; message: string; userId: string }) => {
      // Handle streaming AI responses
      // This would integrate with the chat controller for real-time responses
    });

    // Note auto-save
    socket.on('note:autosave', async (data: { noteId: string; content: string; userId: string }) => {
      try {
        await prisma.note.update({
          where: {
            id: data.noteId,
            userId: data.userId
          },
          data: { content: data.content }
        });

        socket.emit('note:saved', { noteId: data.noteId });
      } catch (error) {
        socket.emit('note:save-error', { noteId: data.noteId, error: 'Failed to save' });
      }
    });

    // Habit completion
    socket.on('habit:complete', async (data: { habitId: string; userId: string; note?: string }) => {
      try {
        await prisma.habitCompletion.create({
          data: {
            habitId: data.habitId,
            completedAt: new Date(),
            note: data.note
          }
        });

        // Notify all user's devices
        io.to(data.userId).emit('habit:completed', {
          habitId: data.habitId,
          completedAt: new Date()
        });
      } catch (error) {
        socket.emit('habit:complete-error', { error: 'Failed to complete habit' });
      }
    });

    // Plan upgrade notification
    socket.on('plan:upgraded', (userId: string) => {
      io.to(userId).emit('plan:upgraded', { message: 'Your plan has been upgraded!' });
    });

    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
    });
  });
}
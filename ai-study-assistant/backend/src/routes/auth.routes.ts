import { Router } from 'express';

const router = Router();

// Clerk webhook for user creation/updates
router.post('/webhook', async (req, res) => {
  try {
    const { prisma } = await import('../index');

    // Verify webhook signature (in production)
    // const webhook = new Webhook(process.env.CLERK_WEBHOOK_SECRET!);
    // const payload = webhook.verify(req.body, req.headers);

    const payload = req.body;

    if (payload.type === 'user.created' || payload.type === 'user.updated') {
      const { id, email_addresses, first_name, last_name, image_url } = payload.data;

      const email = email_addresses?.[0]?.email_address;
      const name = `${first_name || ''} ${last_name || ''}`.trim() || email;

      await prisma.user.upsert({
        where: { clerkId: id },
        update: {
          email,
          name,
          avatar: image_url
        },
        create: {
          clerkId: id,
          email: email || '',
          name,
          avatar: image_url,
          plan: 'FREE',
          subjects: '[]'
        }
      });
    }

    res.json({ success: true });
  } catch (error) {
    console.error('Webhook error:', error);
    res.status(500).json({ success: false, error: 'Webhook processing failed' });
  }
});

export default router;
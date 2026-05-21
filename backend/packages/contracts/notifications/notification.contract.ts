import { z } from 'zod';

export const CreateNotificationSchema = z.object({
  recipientId: z.string().uuid(),
  senderId: z.string().uuid(),
  type: z.enum(['LIKE', 'REPLY', 'FOLLOW' , 'UNFOLLOW' , 'DISLIKE' , 'COMMENT']),
  referenceId: z.uuidv6()
});

export type CreateNotification = z.infer<typeof CreateNotificationSchema>;
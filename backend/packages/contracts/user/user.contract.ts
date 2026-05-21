import { z } from 'zod';

export const UserFollowedEventSchema = z.object({
  eventId: z.uuid(),
  timestamp: z.iso.datetime(),
  data: z.object({
    followerId: z.uuid(),
    followingId: z.uuid()
  })
});

export const UserUnFollowedEventSchema = z.object({
    eventId: z.uuid(),
    timestamp: z.iso.datetime(),
    data: z.object({
      followerId: z.uuid(),
      followingId: z.uuid()
    })
})

export type UserFollowedEvent = z.infer<typeof UserFollowedEventSchema>;
export type UserUnFollowedEvent = z.infer<typeof UserUnFollowedEventSchema>;
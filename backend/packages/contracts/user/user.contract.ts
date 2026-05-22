/** User social-graph domain events. eventType values come from KafkaTopics. */
import { z } from 'zod';
import { KafkaTopics } from '../../commom/constants/kafka-topics.constants.ts';
import { createDomainEventSchema } from '../core/base-event.schema.ts';

const userFollowedDataSchema = z.object({
    followerId : z.uuid(),
    followingId : z.uuid(),
    followedAt : z.iso.datetime(),
});

const userUnfollowedDataSchema = z.object({
    followerId : z.uuid(),
    followingId : z.uuid(),
    unfollowedAt : z.iso.datetime(),
});

export const userFollowedEventSchema = createDomainEventSchema({
    eventType : KafkaTopics.USER_FOLLOWED,
    data : userFollowedDataSchema,
});

export const userUnfollowedEventSchema = createDomainEventSchema({
    eventType : KafkaTopics.USER_UNFOLLOWED,
    data : userUnfollowedDataSchema,
});

export type UserFollowedEvent = z.infer<typeof userFollowedEventSchema>;
export type UserUnfollowedEvent = z.infer<typeof userUnfollowedEventSchema>;

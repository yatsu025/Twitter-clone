/** Tweet domain events. eventType values come from KafkaTopics. */
import { z } from 'zod';
import { KafkaTopics } from '../../commom/constants/kafka-topics.constants.ts';
import { createDomainEventSchema } from '../core/base-event.schema.ts';

const tweetCreatedDataSchema = z.object({
    tweetId : z.uuid(),
    authorId : z.uuid(),
    content : z.string().max(280),
    createdAt : z.iso.datetime(),
    /** Aligns with TweetType in packages/commom/enums/tweet-type.enum.ts */
    type : z.enum(['TWEET', 'REPLY', 'RETWEET', 'QUOTE', 'COMMENT']).optional(),
});

const tweetDeletedDataSchema = z.object({
    tweetId : z.uuid(),
    authorId : z.uuid(),
    deletedAt : z.iso.datetime(),
});

const tweetLikedDataSchema = z.object({
    tweetId : z.uuid(),
    userId : z.uuid(),
    likedAt : z.iso.datetime(),
});

export const tweetCreatedEventSchema = createDomainEventSchema({
    eventType : KafkaTopics.TWEET_CREATED,
    data : tweetCreatedDataSchema,
});

export const tweetDeletedEventSchema = createDomainEventSchema({
    eventType : KafkaTopics.TWEET_DELETED,
    data : tweetDeletedDataSchema,
});

export const tweetLikedEventSchema = createDomainEventSchema({
    eventType : KafkaTopics.TWEET_LIKED,
    data : tweetLikedDataSchema,
});

export type TweetCreatedEvent = z.infer<typeof tweetCreatedEventSchema>;
export type TweetDeletedEvent = z.infer<typeof tweetDeletedEventSchema>;
export type TweetLikedEvent = z.infer<typeof tweetLikedEventSchema>;

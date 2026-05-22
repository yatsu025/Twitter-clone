/** Notification domain events. Topic: KafkaTopics.NOTIFICATION_SEND → notification.created */
import { z } from 'zod';
import { KafkaTopics } from '../../commom/constants/kafka-topics.constants.ts';
import { createDomainEventSchema } from '../core/base-event.schema.ts';

const notificationCreatedDataSchema = z.object({
    recipientId : z.uuid(),
    senderId : z.uuid(),
    type : z.enum(['LIKE', 'REPLY', 'FOLLOW', 'UNFOLLOW', 'DISLIKE', 'COMMENT']),
    referenceId : z.uuid(),
});

export const notificationCreatedEventSchema = createDomainEventSchema({
    eventType : KafkaTopics.NOTIFICATION_SEND,
    data : notificationCreatedDataSchema,
});

export type NotificationCreatedEvent = z.infer<typeof notificationCreatedEventSchema>;

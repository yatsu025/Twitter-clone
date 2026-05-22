import { z } from 'zod';

/** Supported event schema versions. Bump when data shape breaks backward compatibility. */
export const schemaVersions = ['1'] as const;
export type SchemaVersion = (typeof schemaVersions)[number];

/** Shared Kafka event envelope. Prefer createDomainEventSchema() for domain events. */
const baseEventEnvelopeSchema = z.object({
    eventId : z.uuid(),
    eventType : z.string().min(1),
    schemaVersion : z.enum(schemaVersions).default('1'),
    occurredAt : z.iso.datetime(),
    publishedAt : z.iso.datetime().optional(),
    source : z.string().min(1),
    correlationId : z.string().optional(),
    causationId : z.uuid().optional(),
    metadata : z.record(z.string(), z.unknown()).optional(),
});

/** Builds a versioned event schema: envelope fields + literal eventType + domain data. */
export const createDomainEventSchema = <
    const TEventType extends string,
    TData extends z.ZodType,
>(config : {
    eventType : TEventType,
    data : TData,
}) => {
    return baseEventEnvelopeSchema.extend({
        eventType : z.literal(config.eventType),
        data : config.data,
    });
};

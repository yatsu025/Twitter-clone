import z from "zod";


export const tweetCreatedEventSchema = z.object({
    eventName : z.string(),
    eventId : z.uuidv6(),
    timeStamp : z.iso.datetime(),
    version: z.string().default('v1'),
    data: z.object({
        tweetId: z.uuid(),
        authorId: z.string().uuid(),
        content: z.string().max(280),
        createdAt: z.string().datetime()
    })
});
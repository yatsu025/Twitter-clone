import { Logger } from './logger';

export const logWithContext = (logger: Logger, context: { requestId?: string; topic?: string; traceId?: string }) => {
  return logger.child({
    requestId: context.requestId,
    kafkaTopic: context.topic,
    traceId: context.traceId,
  });
};
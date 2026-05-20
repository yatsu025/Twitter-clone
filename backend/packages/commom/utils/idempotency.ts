export const buildIdempotencyKey = (prefix: string, identifier: string): string => {
  return `idempotency:${prefix}:${identifier}`;
};
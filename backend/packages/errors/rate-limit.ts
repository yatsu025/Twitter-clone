import { BaseError } from "./base.error.ts"
import { errorCode } from "./error-codes.ts"

export class RateLimitError extends BaseError {
    constructor( 
        message ?: string,
        retryAfter ?: number ){
            super(
                429,
                false,
                {
                    code : errorCode.RATE_LIMIT_EXCEEDED as string,
                    message : !!message ? message : "Rate limit exceeded !!!",
                    ...(retryAfter !== undefined ? { retryAfter : retryAfter as number } : {}),
                }
            );
        };
}

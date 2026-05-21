import { BaseError } from "./base.error.ts"
import { errorCode } from "./error-codes.ts"

export class ConflictError extends BaseError {
    constructor( 
        message ?: string ){
            super(
                409,
                false,
                {
                    code : errorCode.CONFLICT as string,
                    message : !!message ? message : "Conflict detected !!!",
                }
            );
        };
}

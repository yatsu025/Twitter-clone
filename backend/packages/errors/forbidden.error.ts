import { BaseError } from "./base.error.ts"
import { errorCode } from "./error-codes.ts"

export class ForbiddenError extends BaseError {
    constructor( 
        message ?: string ){
            super(
                403,
                false,
                {
                    code : errorCode.FORBIDDEN_ACCESS as string,
                    message : !!message ? message : "Forbidden access detected !!!",
                }
            );
        };
}

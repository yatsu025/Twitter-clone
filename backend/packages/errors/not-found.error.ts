import { BaseError } from "./base.error.ts"
import { errorCode } from "./error-codes.ts"

export class NotFoundError extends BaseError {
    constructor( 
        message ?: string ){
            super(
                404,
                false,
                {
                    code : errorCode.NOT_FOUND as string,
                    message : !!message ? message : "Resource not found !!!",
                }
            );
        };
}

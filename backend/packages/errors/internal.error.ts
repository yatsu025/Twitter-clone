import { BaseError } from "./base.error.ts"
import { errorCode } from "./error-codes.ts"

export class InternalError extends BaseError {
    constructor(
        message ?: string,
        code ?: string
    ){
        super(
            500,
            true,
            {
                code : !!code ? code : errorCode.INTERNAL_ERROR as string,
                message : !!message ? message : "Internal server error !!!",
            }
        );
    };
}

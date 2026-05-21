import { BaseError } from "./base.error.ts"
import { errorCode } from "./error-codes.ts"

export class ValidationError extends BaseError {
    constructor( 
        message ?: string,
        fields ?: object ){
            super(
                400,
                false,
                {
                    code : errorCode.VALIDATION_FAILED as string,
                    message : !!message ? message : "Validation failed !!!",
                    fields : fields as Object,
                }
            );
        };
}

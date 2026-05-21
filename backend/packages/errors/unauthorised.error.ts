import { BaseError } from "./base.error.ts"
import { errorCode } from "./error-codes.ts"

export class UnauthorisedError extends BaseError {
    constructor( 
        requestIp : string,
        device : string,
        deviceFootPrint ?: object,
        message ?: string ){
            super(
                401,
                false,
                {
                    code : errorCode.UNAUTHORISED_ACCESS as string,
                    message : !!message ? message : "Unauthorised access detected !!!",
                    requestIp : requestIp as string,
                    device : device as string,
                    deviceFootPrint : deviceFootPrint as Object,
                }
            );
        };
}

import { errorCodes } from "./error-codes"; 

export class UnauthorisedError extends Error {
    public readonly statusCode : number = 401;
    public readonly code = errorCodes.UNAUTHORISED_ERROR as string;

    constructor( 
        message : string = "ACCESS_DENIED" as string
    ){
            super(message);
    };
}
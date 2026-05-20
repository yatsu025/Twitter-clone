import { errorCodes } from "./error-codes.ts";

export class ValidationError extends Error {
    public readonly statusCode : number = 400 as number;
    public readonly code : string = errorCodes.VALIDATION_ERROR as string;

    constructor(
        message :  string
    ){
        super(message);
    }
}
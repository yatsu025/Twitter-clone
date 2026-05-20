import { errorCodes } from "./error-codes.ts";


export class ConflictError extends Error {
    public readonly statusCode : number = 409 as number;
    public readonly code : string = errorCodes.CONFLICT as string;

    constructor(
        message ?: string
    ){
        super(!!message ? message : "Conflict Occured");
    }
}
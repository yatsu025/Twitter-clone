import { errorCodes } from "./error-codes";

export class InternalError extends Error {
    public readonly statusCode : number = 500;
    public readonly code : string = errorCodes.INTERNAL_SERVER_ERROR as string;

    constructor(
        message ?: string
    ){
        super(!!message ? message : "Internal Server error !!")
    }
}
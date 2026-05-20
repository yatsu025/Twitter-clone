import { errorCodes } from "./error-codes";

export class RateLimitError extends Error {
    public readonly statusCode : number = 403;
    public readonly code : string = errorCodes.RATE_LIMIT_EXCEEDED as string
    public deviceIp : string;

    constructor(
        message : string = "Too many requests , please try again later !!",
        deviceIp : string
    ){
        super(message);
        this.deviceIp = deviceIp as string;
    }
}
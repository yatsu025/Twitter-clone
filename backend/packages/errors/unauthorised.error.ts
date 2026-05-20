import {errorCodes} from './error-codes.ts'

export class UnauthorisedError extends Error {
   public readonly statusCode : number = 401;
   public readonly code : string = errorCodes.UNAUTHORISED_ERROR as string;

   constructor(
    message : string = "AUTHENTICATION_REQUIRED"
   ){
    super(message);
   }
}
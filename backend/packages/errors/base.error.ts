export class BaseError extends Error {
    statusCode : number
    isCritical : boolean
    payload : {
        code : string
        message : string
        [key: string]: unknown
    }

    constructor(
        statusCode : number , 
        isCritical : boolean , 
        payload : {  
            code : string , 
            message : string
            [key: string]: unknown
        }){
        super(payload.message);
        this.statusCode = statusCode as number
        this.isCritical = isCritical as boolean
        this.payload = payload as Object as {
            code : string , 
            message : string
            [key: string]: unknown
        }
        this.name = this.constructor.name;
        Error.captureStackTrace?.(this, this.constructor);
    }
}

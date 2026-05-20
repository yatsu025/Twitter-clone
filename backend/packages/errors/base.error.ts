export class BaseError extends Error {
    statusCode : number
    isCritical : boolean
    payload : {
        code : string
        message : string
    }

    constructor(
        code : number , 
        severity : boolean , 
        payload : {  
            code : string , 
            message : string
        }){
        super();
        this.statusCode = code as number
        this.isCritical = severity as boolean
        this.payload = payload as Object as {code : string , message : string}
    }
}
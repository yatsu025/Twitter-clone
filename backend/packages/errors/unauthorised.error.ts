export class UnauthorisedError extends Error {
    statusCode : number = 403;
    payload : {
        code ?: string,
        message ?: string,
        requestIp : string,
        device : string,
        deviceFootPrint ?: object
    }  = {
        code : "UNAUTHORISED_ACCESS" as string,
        message : "" as string,
        requestIp : "" as string,
        device : "" as string,
        deviceFootPrint : {} as Object
    };

    constructor( 
        requestIp : string,
        device : string,
        deviceFootPrint ?: object,
        message ?: string ){
            super();
            this.payload = {
                message : !!message ? message : "Unauthorised access detected !!!",
                device,
                deviceFootPrint,
                requestIp
            }
        };
}
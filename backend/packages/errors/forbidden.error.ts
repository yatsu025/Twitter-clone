export class UnauthorisedError extends Error {
    statusCode : number = 401;
    payload : {
        code ?: string,
        message ?: string,
    }  = {
        code : "FORBIDDEN_ACCESS" as string,
        message : "" as string,
    };

    constructor( 
        message ?: string ){
            super();
            this.payload = {
                message : !!message ? message : "Unauthorised access detected !!!",
            }
        };
}
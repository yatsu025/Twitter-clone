export class InternalError extends Error {

    statusCode : number;
    payload : {
        code : string,
        message : string 
    };
    constructor(
        code : number,
        payload : {
            code : string,
            message : string
        }
    ){
        super();
        this.statusCode = code as number;
        this.payload = payload as Object as {code : string , message : string};
    };
}
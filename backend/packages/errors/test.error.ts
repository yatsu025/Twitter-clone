import { BaseError } from "./base.error.ts"

const error = new BaseError(500 , true , { code : "INVALIDATE_USER" , message : "Invalidate token for user"})

console.log(error)
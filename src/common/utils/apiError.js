class ApiError extends Error {
    constructor (statuscode,message){
        super(message)
        this.statuscode = statuscode
        Error.captureStackTrace(this,this.constructor)
    }
    static badrequest(message = "bad request"){
        return new ApiError(400,message)
    }
     static unauthorized(message = "Unauthorized"){
        return new ApiError(401,message)
    }
    static conflict(message = "conflict"){
        return new ApiError(409,message)
    }
   static forbidden(message = "forbidden"){
        return new ApiError(412,message)
    }
    
 static notfound(message = "notfound"){
        return new ApiError(412,message)
    }
}
export default ApiError
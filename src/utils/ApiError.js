class ApiError extends Error {
    constructor(
        statusCode,
        message= "Something went wrong",
        error = [],
        statck = ""
    ){
        super(message)
        this.statusCode = statusCode
        this.data = null 
        this.meassage = message
        this.success = false;
        this.error = errors
        
        if( statck) {
            this.stack = this.stack
        } else{
            Error.captureStackTrace(this, this.
                constructor)
            
        }
    }
}
export {ApiError}
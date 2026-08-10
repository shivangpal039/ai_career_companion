class API_ERROR extends Error{
    constructor(
        statusCode,
        message ="something went wrong",
        error =[],
        stack ="",
    )
    {
    super(message)
        this.statusCode = statusCode;
        this.message = message;
        this.data = null;
        this.success = false;
        this.error = this.error;

        if(this.stack){
            this.statusCode = stack;
        }
        else{
            this.stack = Error.captureStackTrace(this , this.constructor);
        }

}}


export {API_ERROR};
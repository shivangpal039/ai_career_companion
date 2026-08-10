import {validationResult} from"express-validator"
import { API_ERROR } from "../utils/api_error.js"

const validator = (req , res , next) =>{
    const error = validationResult(req);

    if(error.isEmpty()){
        return next();
    }

    const extractError = [];
    error.array().map((err) =>{
        extractError.push(
            {[err.path]:err.msg}
        )
    });

    throw new API_ERROR(401,"Recieved data is not valid",extractError);
}

export default validator;
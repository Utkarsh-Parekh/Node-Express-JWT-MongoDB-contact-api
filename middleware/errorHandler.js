const {errorConstants} = require('../constants');
const errorHandler = (err,req,res,next) => {
    const statusCode = res.statusCode ? res.statusCode : 500;
    
    switch (statusCode) {
        case errorConstants.VALIDATION_ERROR:
            res.json({
                title: "Validation Error",
                message: err.message
            })
            break;
    
         case errorConstants.FORBIDDEN:
            res.json({
                title: "Forbidden Error",
                message: err.message
            })
            break;
            
         case errorConstants.NOT_FOUND:
            res.json({
                title: "Not Found",
                message: err.message
            })
            break;  
            
         case errorConstants.UNAUTHORIZED:
            res.json({
                title: "Unauthorized User",
                message: err.message
            })
            break;   
            
            
         case errorConstants.SERVER_ERROR:
            res.json({
                title: "Server Error",
                message: err.message
            })
            break;       
        default:
            res.json({
                title: "Error",
                message: err.message
            })
            break;
    }
}

module.exports = errorHandler;
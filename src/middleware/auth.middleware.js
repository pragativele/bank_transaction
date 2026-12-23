//middleware used to check whether user is logged in or not
//how middleware do that
//at the time of registeration of user we assign a token to user 
//middleware checks that token if it is present in cookie/hearders or not
//then verify token is correct or not

const userModel = require("../models/user.model")
const jwt = require("jsonwebtoken");


//check whether token is presnt in cookies or header coz token can appear at both
async function authMiddleware(req, res, next){
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1]

    //if token is not found
    if(!token){
        return res.status(401).json({
            message: "Unauthorized access, token is missing"
        })
    }

    //if token is found
    try{
        //decode contains user id coz we created token using userid in auth controller file
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        //find user and save into const user
        const user = await userModel.findById(decoded.userId)

        req.user = user //save user into req object so that we can access it in controller

        return next() //call next middleware or controller
    }catch(err){
        return res.status(401).json({
            message: "Unauthorized access, token is invalid"
        })
    }
}

module.exports = {
    authMiddleware
}
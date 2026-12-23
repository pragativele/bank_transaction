//this controller takes data from user and creates an account
//by checking some condition from middleware
const accountModel = require("../models/account.model")


async function createAccountController(req, res){
    const user = req.user;

    //create account for user
    const account = await accountModel.create({
        user : user._id
    })

    //201:- created/ registered successfully
    res.status(201).json({
        account
    })
}

module.exports = {
    createAccountController
}
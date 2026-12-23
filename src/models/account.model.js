//this file is used for acc of user where each user have multiple acc so we need to find all that acc separately

const mongoose = require("mongoose");


const accountSchema = new mongoose.Schema({
    //there are multiple user acc to find one of them its very time consuming for that indexing is used
    user:{
        type:mongoose.Schema.Types.ObjectId,
        //take ref from usermodel same name we have to given
        ref : "user",
        required: [true, "Account must be associated with a user"],
        //indexing is used to seed up the searching in moongodb
        index : true
    },
    //define status of of acc where it is active, closed, or frozen
    status: {
        type: String,
        //enum provide fixed values
        //for ex in acc status we only have 3 type of val active, closed, frozen
        enum: {
            values: ["ACTIVE", "FROZEN", "CLOSED"],
            message: "Status can be either action, closed or frozen"
        },
        default: "ACTIVE"
    },
    currency: {
        type: String,
        required: [true, "Currency is required for creating an acc"],
        default: "INR"
    }
},
{
        timestamps: true
})

//compond index
//normal index applied on 1 feild compond interest applied on multiple field
//here we can search for account by user name and status of acc
accountSchema.index({user: 1, status:1})

const accountModel = mongoose.model("account", accountSchema)
module.exports = accountModel
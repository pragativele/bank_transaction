const express = require("express")
const connectToDB = require("./config/db");
const cookieParser = require("cookie-parser")
const app = express();

//to read from req.body
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cookieParser())

//routes work is wrtten in other file so we need to require that work
const authRouter = require("./routes/auth.routes")
const accountRouter = require("./routes/accounts.routes")

//use of that routes by defining api
app.use("/api/auth", authRouter)
app.use("/api/accounts", accountRouter)

connectToDB();


module.exports = app
const express = require("express")
// require all the routes here
const authRouter = require("./Routes/auth.routes")
const app = express()
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const cookiesParser = require('cookie-parser')

app.use(cookiesParser())

//Using all the routes here
app.use("/api/auth",authRouter)


module.exports = app

require("dotenv").config()
const connectDb = require("./config/database")
const app = require('./src/app')
connectDb()

app.listen(3000,()=>{
    console.log("Server is running on the port 3000")
})
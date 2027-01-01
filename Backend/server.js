
require("dotenv").config()
const connectDb = require("./config/database")
const app = require('./src/app')
const { generateInterviewReport } = require("./src/services/geminiService")
const {resume,selfDescription,jobDescription}= require("./src/services/temp")
connectDb()



app.listen(3000,()=>{
    console.log("Server is running on the port 3000")
})
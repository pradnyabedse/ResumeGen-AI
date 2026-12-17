const mongoose = require('mongoose')


async function connectTODB(){
   try { 
    mongoose.connect(process.env.MONGOURI)
    console.log('Connected to Database')
    
   } catch (error) {
    console.log("The error from the database",error)
    
   }
}

module.exports = connectTODB
const mongoose = require('mongoose')
const blacklistSchema  = new mongoose.Schema(
    {
        token: {
            type: String,
            required: true,
            unique: true
        }
    },
    {
        timestamps: true
    }
)

const blacklistSchemaModel= mongoose.model('blacklist',blacklistSchema)
module.exports = blacklistSchemaModel
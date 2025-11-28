const mongoose = require('mongoose')

const passwordSchema = mongoose.Schema({
    id:String,
    userId:String,
    pName:String,
    pPassword:{
        type:String,
    }
})

module.exports = mongoose.model('Password',passwordSchema)
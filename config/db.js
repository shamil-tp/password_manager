const mongoose = require('mongoose')

async function connectDB(){
    try{
        await mongoose.connect(process.env.DB)
        console.log("connected to DB")
    }catch(e){
        console.log('db connection failed')
        console.log(e)
    }
}
module.exports = connectDB
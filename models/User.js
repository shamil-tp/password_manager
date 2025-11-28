const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
// const { name } = require('ejs')

const userSchema = mongoose.Schema({
    id: String,
    name: String,
    password: {
        type: String,
    }
})

userSchema.pre('save', async function (next) {
    if (!(this.isModified('password'))) {
        return next()
    }
    this.password = await bcrypt.hash(this.password, 10)
})

userSchema.methods.isValidatedPassword = async function (userPassword) {
    try {
        return await bcrypt.compare(userPassword, this.password)
    } catch (e) {
        console.log('error in bcrypt compare')
        console.log(e)
    }
}

userSchema.methods.getJwtToken = function () {
    try {
        return jwt.sign({
            id: this.id,
            name: this.name
        }, process.env.JWT_SECRET, 
        {expiresIn: '8h'})
    } catch (e) {
        console.log('error on get jwt token')
        console.log(e)
    }
}

module.exports = mongoose.model('User', userSchema)
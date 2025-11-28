const User = require('../models/User')
const sendCookie = require('../utils/sendCookie')

exports.GetLoginPage = (req,res)=>{
    try{
        return res.render('login',{msg:''})
    }catch(e){
        console.log('login not rendered')
        console.log(e)
    }
}
exports.Login = async(req,res)=>{
    try{
        let {name,password} = req.body
        console.log(name,password)


        let user = await User.findOne({name:name})
        if(!user){
            return res.render('login',{msg:"incorret username"})
        }
        console.log(user)
        let validation = await user.isValidatedPassword(password)
        console.log(validation,"validation error")

        if(!validation){
            return res.render('login',{msg:'incorrect password'})
        }
        console.log(validation)

        return sendCookie(user,res)
    }catch(e){
        console.log('login not rendered')
        console.log(e)
    }
}
exports.GetSignupPage = (req,res)=>{
    try{
        return res.render('signup')
    }catch(e){
        console.log('signup not rendered')
        console.log(e)
    }
}
exports.Signup = async(req,res)=>{
    try{
        let {name,password} = req.body
        await User.create({
            id:Date.now(),
            name:name,
            password:password
        })
        return res.redirect('/login')
    }catch(e){
        console.log('sign up failed')
        console.log(e)
    }
}
exports.Logout =(req,res)=>{
    try{
        return res.cookie('token',null).redirect('/login')
    }catch(e){
        console.log('logout failed')
        console.log(e)
    }
}



const User = require('../models/User')
const Password = require('../models/Password')
exports.GetHomePage = async(req,res)=>{
    try{
        let user = await User.findOne({id:req.user.id})
        let passwords = await Password.find({userId:req.user.id})
        console.log(passwords)
        return res.render('home',{user:req.user,passwords:passwords})
    }catch(e){
        console.log('login not rendered')
        console.log(e)
    }
}
exports.StorePassword = async(req,res)=>{
    try{
        let {pName,pPassword} = req.body
        let user = await User.findOne({name:req.user.name})

        await Password.create({
            id:Date.now(),
            userId:user.id,
            pName:pName,
            pPassword:pPassword
        })
        return res.redirect('home')
    }catch(e){
        console.log('login not rendered')
        console.log(e)
    }
}
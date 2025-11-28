const jwt = require('jsonwebtoken')

exports.isLoggedIn = (req,res,next)=>{
    try{
        let token = req.cookies.token
        if(!token){
            return res.redirect('/login')
        }
        const decoded = jwt.verify(token,process.env.JWT_SECRET)
        console.log(decoded,'decoded var')
        req.user = decoded
        console.log(req.user)
        return next()
    }catch(e){
        console.log('login middleware faliure')
        console.log(e)
    }
}
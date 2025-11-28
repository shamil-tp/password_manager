const sendCookie = async function(user,res) {
    try{
        let token = await user.getJwtToken()
        let options = {
            httpOnly:true,
            expires:new Date(Date.now() + 7 * 60 * 60 * 1000)
        }
        return res.cookie('token',token,options).redirect('/home')
    }catch(e){
        console.log("error while sending cookie")
        console.log(e)
    }
}

module.exports = sendCookie
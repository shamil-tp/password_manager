const router = require('express').Router()
const { GetLoginPage, Login, GetSignupPage, Signup, Logout } = require('../controllers/auth')

router
    .route('/login')
    .get(GetLoginPage)
    .post(Login)
router
    .route('/signup')
    .get(GetSignupPage)
    .post(Signup)
router
    .route('/logout')
    .get(Logout)

module.exports = router
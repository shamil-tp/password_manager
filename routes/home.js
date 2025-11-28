const { GetHomePage, StorePassword } = require('../controllers/home')

const router = require('express').Router()

router
    .route('/home')
    .get(GetHomePage)
    .post(StorePassword)

module.exports = router
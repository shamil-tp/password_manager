require('dotenv').config()

const cookieParser = require('cookie-parser')
const express = require('express')
const connectDB = require('./config/db')
const app = express()

const port = 3000 || process.env.PORT
const auth = require('./routes/auth')
const home = require('./routes/home')
const { isLoggedIn } = require('./middlewares/auth')

app.set('view engine','ejs')

app.use(express.urlencoded())
app.use(cookieParser())

app.use('/',auth)
app.use('/',isLoggedIn,home)

app.use((req,res)=>{
    return res.send('<h1>error page not found<h1>')
})
app.listen(port,()=>{
    console.log('app is running')
    connectDB()
})
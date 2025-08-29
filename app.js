const express = require('express')
const dotenv = require('dotenv').config()
const ejs = require('ejs')
const dbCon = require('./app/config/dbcon')
const path = require('path')
const flash = require('connect-flash')
const session = require('express-session')
const cookieParser = require('cookie-parser')

const app = express()

dbCon()

app.use(session({
    cookie: {
        maxAge: 60000
    },
    secret: "adasssssssssssss",
    resave: false,
    saveUninitialized: false
}));

app.set('view engine','ejs')
app.set('views','views')

app.use(express.json())
app.use(flash())
app.use(express.urlencoded({extended:true}))
app.use(cookieParser())

app.use(express.static('public'))
app.use('/uploads',express.static(path.join(__dirname,'uploads')))


const ProductRoute = require('./app/routes/ProductRouter')
app.use(ProductRoute)

const port = 3006

app.listen(port, () => {
    console.log(`Server running successfully at ${port}`)
})
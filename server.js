const express = require ("express")
const mongoose = require("mongoose")
const router = require('./router/urlrouter')
require("dotenv").config()
PORT=process.env.PORT
url = process.env.url

const app = express()
 app.use(express.json())
 app.use('/api/shortUrl', router)

 app.use(express.urlencoded({extended:false}))

 

//  app.get('/', (req,res)=>{
//    res.send('Welcome to Folake Shortner')
//  })

 mongoose.connect(url).then(()=>{
    console.log("successful connection to database")
 })
 .catch(()=>{
    console.log("error connecting")
 })

app.listen(PORT,()=>{
    console.log(`runing on ${PORT}`)
})
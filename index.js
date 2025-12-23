const express=require('express')
const mongoose=require('mongoose');
const cors=require('cors')
const dotenv=require('dotenv');
const bodyParser = require('body-parser');
const router = require('./router/Userrout');

const app=express()
app.use(bodyParser.json())
app.use(cors())
dotenv.config()

let PORT=process.env.PORT ||3200
let url=process.env.MONGOURL

mongoose.connect(url).then(()=>{
    console.log('mongoose are connected succefully..')

    app.listen(PORT,()=>{
        console.log(`server running on port ${PORT}`)
    })

}).catch(err=>console.log(err))

app.use('/api',router)
require('dotenv').config()
const express = require('express')
const app = express()

const helloRouter = require('./routes/hello')
app.use(express.json())

app.use('/',(req,res)=>{
    res.send('welcome to simple Node.js on Azure app')

})

const PORT = process.env.PORT || 3002
app.listen(PORT, ()=> console.log(`server running on port ${PORT}`))
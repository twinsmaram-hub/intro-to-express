const express =require('express')  
const app =express()  
app.use(express.static('public'))
 
app.get('/about',(req,res)=>{
   // res.send('<p>Success!</p>')
    res.sendFile(__dirname+"/views/about.html")
})

app.get('/index',(req,res)=>{
    res.sendFile(__dirname+"/views/index.html")
})


app.listen(3000,()=>{
    console.log('App is running on port 3000 ')
}) 
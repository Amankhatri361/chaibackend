require('dotenv').config()
const express = require("express");
const app = express();


app.get("/",(req,res)=>{
    res.send("Hello world")
})

app.get("/twitter",(req,res)=>{
    res.send("Aman Khatri")
})

app.get("/login",(req,res)=>{
    res.send("<h1>Please login at chai aur code</h1>")
})

app.get("/youtube",(req,res)=>{
    res.send("<h2>Chai aur Youtube</h2>")
})


app.listen(process.env.PORT,()=>{
    console.log("Server listen on port:",process.env.PORT);
})

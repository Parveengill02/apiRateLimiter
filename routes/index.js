const express=require('express');
const app=express.Router();
const userRoutes=require('../src/userRoutes')
app.use("/user",userRoutes)

module.exports=app;

const express = require('express');
const app=express();
require ('dotenv').config();
const indexRouter=require('./routes/index');

const PORT=process.env.PORT || 3000;
 app.use(express.json());
app.use('/api',indexRouter);

//Server connection
app.listen(PORT,()=>console.log(`Server is running on PORT ${PORT}`))
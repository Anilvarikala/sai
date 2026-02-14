require("dotenv").config();

const express=require('express');
const cors=require('cors')
const port=3000;
const app=express();
app.use(cors());
const authroutes=require('./routes/auth-routes');
app.use(express.json());
const connectDB=require('./db/db');
connectDB();
app.get('/',(req,res)=>{
  res.send('hello world');
})
app.use('/api/auth',authroutes);
app.listen(port,()=>{
  console.log(`server running on port ${port}`);
})
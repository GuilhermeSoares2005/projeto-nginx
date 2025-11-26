const express=require('express');
const app=express();
const PORT=3000;
app.get('/api',(req,res)=>res.json({server:'api-01'}));
app.listen(PORT,()=>console.log('api-01 running'));
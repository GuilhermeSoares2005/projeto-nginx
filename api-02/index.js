const express=require('express');
const app=express();
const PORT=3000;
app.get('/api',(req,res)=>res.json({server:'api-02'}));
app.listen(PORT,()=>console.log('api-02 running'));
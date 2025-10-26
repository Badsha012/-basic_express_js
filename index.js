const exprss =require('express');
const app=exprss();
const port=5000;

app.get('/',(req,res)=>{
    res.send('hello world');

})


app.listen(port,()=>{
    console.log(`My first serer is running on port :${port}`)
})
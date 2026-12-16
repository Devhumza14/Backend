require('dotenv').config()
const express = require('express');
const app = express();
const port = process.env.PORT;

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get("/humza",(req,res)=>{
    res.send("My name is Humza")

})

app.get("/login",(req,res)=>{
    res.send('<h1>Welcome to chai aur code</h1>')
})

app.get("/youtube",(req,res)=>{
    res.send("<h2>Chai aur Code</h2>")
})


app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`);
});


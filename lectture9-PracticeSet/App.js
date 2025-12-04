const express = require('express');
const app = express();
const PORT = 3001;

app.get('/',(req,res,next)=>{
  res.send('<h1>Welcome to home page</h1><br> <a href="/contact-page" >Go to contact page</a> ')
})

app.get('/contact-page',(req,res,next)=>{
console.log('welcome to the contact page')
res.send(`<form action="/contact-page" method="POST">
  <h1>please give your Details...</h1>
    <input type="text" name="number" placeholder="enter your number">
    <br>
    <input type="text" name="name" placeholder="enter your name">
    <br>
    <button>Submit</button>
  </form>`)
})
app.post('/contact-page',(req,res,next)=>{
   res.send(`
    <h2>Thank you, !</h2>
    <p>Your number:</p>
  `);
})

app.listen(PORT,()=>{
  console.log(`server is running`);
})

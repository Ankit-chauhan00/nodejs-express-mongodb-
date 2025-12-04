const express = require('express')
const handler = require('./user');

const app = express();

app.use('/',(req,res,next)=>{
  console.log('in the first middleware');
  next();
})
app.use('/',(req,res,next)=>{
  console.log('in the second middleware');
  res.send('<p>welcome to Ankit Chauhan learning </p>');
  next()
})

const PORT = 3001;
app.listen(PORT,()=>{
  console.log(`the server is running on address http://localhost${PORT}`);
});
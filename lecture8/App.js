const http = require('http');
const Syntax  = require('./Syntax');
const runtime = require('./runtime');
const PORT = 3001;
const server = http.createServer((req,res)=>{
  console.log(req.url,req.method);
  runtime();
});
server.listen(PORT,()=>{
  console.log(`the server is running on address http://localhost${PORT}`);
});
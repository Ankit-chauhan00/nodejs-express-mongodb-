const http = require('http');
const server =  http.createServer((req,res)=>{
  console.log(req);
});
const PORT = 3001;
server.listen(PORT,()=>{
  console.log(`the server is running of address : http//localhost${PORT}`);
})
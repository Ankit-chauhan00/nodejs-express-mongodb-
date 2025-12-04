const http = require('http');
const PORT = 3000;
const reqhandele = require('./module')
const server = http.createServer(reqhandele)
server.listen(PORT,()=>{
  console.log(`The server is running on the address : http//localhost:${PORT}`);
})
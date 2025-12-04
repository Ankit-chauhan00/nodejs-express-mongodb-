let http = require('http');
let calculater = require('./Calculator')
const server =  http.createServer(calculater)
const PORT = 3001;
server.listen(PORT,()=>{
  console.log(`the server is running on the address :http//localhost:${PORT}`);
})
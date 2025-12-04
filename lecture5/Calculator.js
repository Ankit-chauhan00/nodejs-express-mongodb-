const { URLSearchParams } = require("url");

const calculator = ((req,res)=>{
console.log(req.url,req.headers,req.method);
if(req.url.toLowerCase() === '/calculator'){
  res.setHeader('Content-Type','text/html');
  res.write(`<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title></title>
</head>
<body>
  <h1>Calculator</h1>
  <form action='/calculation-result' method = 'POST'>
    <input type="text" name="a" placeholder="enter the value of a">
    <br>
    <input type="text" name="b" placeholder="enter the value of b">
    <br>
    <button>Submit</button>
  </form>
</body>
</html>`)
return res.end();
}
else if(req.url.toLowerCase() === '/calculation-result' && req.method == 'POST'){
  const body = [];
  req.on('data', chunk => {
      body.push(chunk);
    });
  req.on('end',()=>{
    const parsedBody = Buffer.concat(body).toString();
    const params = new URLSearchParams(parsedBody);
    const a = Number(params.get('a'));
    const b = Number(params.get('b'));


    res.setHeader('Content-Type','text/html');
    res.write(`
      <h1> a is ${a}</h1>
      <h1> b is ${b}</h1>
      <h2> sum is ${a+b}</h1>
      <a href='/'>Back</>
      `);
      return res.end();
  })
  return;
}

res.setHeader('Content-Type','text/html');
res.write(`<h1> Welocome</h1>
  <a href = '/calculator' >Go to Calculator page</a>`)
return res.end()
});

module.exports = calculator;
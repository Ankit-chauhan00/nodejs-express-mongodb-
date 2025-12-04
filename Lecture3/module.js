
const fs = require('fs');
const { URLSearchParams } = require('url');

const handler = (req, res) => {
  console.log(req.url, req.method);

  if (req.url.toLowerCase() === '/submit-detail' && req.method === 'POST') {
    const body = [];

    req.on('data', chunk => {
      body.push(chunk);
    });

    req.on('end', () => {
      const fullbody = Buffer.concat(body).toString();
      const param = new URLSearchParams(fullbody);
      const bodyobject = Object.fromEntries(param);

      fs.writeFileSync('userobject.txt', JSON.stringify(bodyobject));

      res.statusCode = 302;
      res.setHeader('Location', '/');
      return res.end();
    });

    return;
  }

  res.setHeader('Content-Type', 'text/html');
  res.write(`
<html>
<body>
  <h1>Enter your name...</h1>
  <form action="/submit-detail" method="POST">
    <input type="text" name="username" placeholder="Enter Your Name">
    <br>
    <input type="radio" id="male" name="gender" value="male">
    <label for="male">Male</label>
    <br>
    <input type="radio" id="female" name="gender" value="female">
    <label for="female">Female</label>
    <br>
    <button>Submit</button>
  </form>
</body>
</html>
  `);
  return res.end();
};

module.exports = handler;

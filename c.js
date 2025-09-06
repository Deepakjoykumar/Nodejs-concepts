const http = require('http');
const fs = require('fs');

function rqListener(req, res) {
    const url=req.url;
    const method=req.method;
    if(url==='/'){    
    res.setHeader('Content-Type', 'text/html');
    res.write('<html>');
    res.write('<head><title>Enter Form Details</title></head>');
    res.write('<body><form action="/message" method="POST" enctype="multipart/form-data"><input type="text" name="title"><input type="file" name="file"><button type="submit">Submit</button></form></body>');
    res.write('</html>');
    return res.end();
}    
if(url==='/message' && method==='POST'){
    req.on('data', (chunk) => {
        console.log(chunk);
    });
    fs.writeFileSync('message.txt','DUMMY');
    res.setHeader('Location', '/');
    res.statusCode=302;
    return res.end();
}
    res.setHeader('Content-Type', 'text/html');
    res.write('<html>');
    res.write('<head><title>My First Page</title></head>');
    res.write('<body><h1>Hello World</h1></body>');
    res.write('</html>');
    res.end();
}
const server = http.createServer(rqListener);
server.listen(3000);
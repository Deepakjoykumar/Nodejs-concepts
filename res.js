const http = require('http');

function rqListener(req, res) {
    const url=req.url;
    if(url==='/'){    
    res.setHeader('Content-Type', 'text/html');
    res.write('<html>');
    res.write('<head><title>Enter Form Details</title></head>');
    res.write('<body><form action="/message" method="POST"><input type="text" name="title"><button type="submit">Submit</button></form></body>');
    res.write('</html>');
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
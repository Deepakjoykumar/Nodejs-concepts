const fs = require('fs');
const requestHandler =(req,res)=>{

const url=req.url;
    const method=req.method;
    if(url==='/'){    
    res.setHeader('Content-Type', 'text/html');
    res.write('<html>');
    res.write('<head><title>Enter Form Details</title></head>');
    res.write('<body><form action="/message" method="POST"><input type="text" name="title"><button type="submit">Submit</button></form></body>');
    res.write('</html>');
    return res.end();
}    
if(url==='/message' && method==='POST'){
    
    const body=[];
    req.on('data', (chunk) => {
        body.push(chunk);
        console.log(chunk); 
    });

    return req.on('end', () => {
        console.log('file received');
        const parsedBody=Buffer.concat(body).toString();
        const message = parsedBody.split('=');
        fs.writeFile('message.txt',message[1], (err) => {
        console.log('File Written');//asynchronous write//single thread non blocking
        res.setHeader('Location', '/');
        res.statusCode=302; 
        return res.end();
        });  
        
    });
    
}
    res.setHeader('Content-Type', 'text/html');
    res.write('<html>');
    res.write('<head><title>My First Page</title></head>');
    res.write('<body><h1>Hello World</h1></body>');
    res.write('</html>');
    res.end();
};
module.exports = {handler:requestHandler,sometext:'Printing some text'};
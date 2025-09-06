// const http = require('http');

// function rqListener(req, res) {
//     console.log(req.method);
//     process.exit();
// }
// const server = http.createServer(rqListener);
// server.listen(3000);
const http = require('http');

function rqListener(req, res) {
    console.log(req.headers);
    process.exit();
}
const server = http.createServer(rqListener);
server.listen(3000);
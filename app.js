const http = require('http');

function rqListener(req, res) {
    console.log(req.url);
    process.exit();
}
const server = http.createServer(rqListener);
server.listen(3000);
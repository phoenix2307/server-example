const http = require('http')

let counter = 0;

const server = http.createServer((req, res) => {
    console.log(`request: ${++counter}`)

    res.setHeader('Content-Type', 'text/plain; charset=utf-8')
    res.setHeader('Access-Control-Allow-Origin', '*')

    if(req.url === '/hello') {
        res.statusCode = 200;
        res.end('Hello my friend!')
    } else if(req.url === '/error') {
        throw new Error('Something went wrong, samurai!')
    } else {
        res.statusCode = 404;
        res.end('Not Found!')
    }
});

const port = 3000;
server.listen(port, () => {
    console.log(`server listening on port: ${port}`);
});

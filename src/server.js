import http from 'node:http';

const server = http.createServer((req, res) => {
    if (req.method === 'GET' && req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            message: 'Welcome to TaskFlow API',
            status: 'running'
        }));
    }

    else if (req.method === 'GET' && req.url === '/health') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            status: 'ok'
        }));
    }

    else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            error: 'Not found',
            message: `Cannot ${req.method} ${req.url}. Try GET / or GET /health.`
        }));
    }
});

server.listen(3000, () => {
    console.log('TaskFlow API running at http://localhost:3000');
});

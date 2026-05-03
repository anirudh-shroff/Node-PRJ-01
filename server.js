const http = require('http');
const fs = require('fs');

const PORT = 3000;

const server = http.createServer((req, res) => {
    const { url } = req;
    
    let fileName = '';

    if (url === '/') fileName = 'index.html';
    else if (url === '/about') fileName = 'about.html';
    else if (url === '/blog') fileName = 'blog.html';
    else if (url === '/contact') fileName = 'contact.html';
    else if (url === '/services') fileName = 'services.html';
    else fileName = '404.html';

    fs.readFile(fileName, (err, data) => {
        if (err) {
            res.statusCode = 500;
            return res.end("Server Error");
        }

        res.setHeader('Content-Type', 'text/html');
        res.end(data);
    });
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
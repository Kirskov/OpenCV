// Minimal static server for the tests.
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const types = {
    '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript',
    '.jpg': 'image/jpeg', '.woff2': 'font/woff2'
};

// transform(pathname, body) lets a test publish a modified version of a file
export function createServer(transform = (pathname, body) => body) {
    return http.createServer(async (request, response) => {
        let { pathname } = new URL(request.url, 'http://localhost');
        if (pathname.endsWith('/')) pathname += 'index.html';
        try {
            const body = await readFile(path.join(root, pathname));
            response.writeHead(200, {
                'Content-Type': types[path.extname(pathname)] || 'application/octet-stream',
                'Cache-Control': 'no-cache'
            });
            response.end(transform(pathname, body));
        } catch {
            response.writeHead(404).end();
        }
    });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
    createServer().listen(Number(process.argv[2]), 'localhost');
}

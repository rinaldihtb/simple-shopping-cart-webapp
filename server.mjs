import http from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const port = Number.parseInt(process.env.PORT ?? '4173', 10);
const root = path.dirname(fileURLToPath(import.meta.url));

const contentTypes = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8'
};

const server = http.createServer(async (request, response) => {
    try {
        const requestUrl = new URL(request.url ?? '/', `http://${request.headers.host}`);
        const requestedPath = requestUrl.pathname === '/'
            ? 'index.html'
            : decodeURIComponent(requestUrl.pathname.slice(1));
        const filePath = path.resolve(root, requestedPath);

        if (!filePath.startsWith(root)) {
            response.writeHead(403);
            response.end('Forbidden');
            return;
        }

        const file = await readFile(filePath);
        response.writeHead(200, {
            'Content-Type': contentTypes[path.extname(filePath)] ?? 'application/octet-stream'
        });
        response.end(file);
    } catch {
        response.writeHead(404);
        response.end('Not found');
    }
});

server.listen(port, '127.0.0.1', () => {
    console.log(`Vue UI running at http://127.0.0.1:${port}`);
});

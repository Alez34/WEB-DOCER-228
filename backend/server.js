const { createServer } = require('node:http');

createServer((request, response) => {
  response.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (request.method === 'GET' && request.url === '/api/message') {
    response.end(JSON.stringify({ message: 'Привет с бэкенда!' }));
    return;
  }

  response.statusCode = 404;
  response.end(JSON.stringify({ error: 'Маршрут не найден' }));
}).listen(3000, '0.0.0.0');

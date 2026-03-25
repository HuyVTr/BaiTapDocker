const http = require('http');
const port = 3000;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.end('Chúc mừng! Bạn đã chạy thành công Dockerfile đơn lẻ (Bài tập 1)\n');
});

server.listen(port, () => {
  console.log(`Server đang chạy tại port ${port}`);
});

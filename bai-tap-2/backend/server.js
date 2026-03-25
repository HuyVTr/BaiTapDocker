const express = require('express');
const cors = require('cors');
const app = express();
const port = 5000;

app.use(cors()); // Cho phép Frontend truy cập

app.get('/api/data', (req, res) => {
  res.json({ message: 'Xin chào! Tôi là dữ liệu từ Backend Node.js' });
});

app.listen(port, () => {
  console.log(`Backend đang chạy tại http://localhost:${port}`);
});

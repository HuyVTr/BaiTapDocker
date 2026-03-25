# Giai đoạn 1: Build (Tối ưu hóa giống trang 4 PDF)
FROM node:18-alpine AS builder
WORKDIR /app
COPY app.js .

# Giai đoạn 2: Run (Chỉ lấy kết quả cuối cùng)
FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app/app.js .

EXPOSE 3000
CMD ["node", "app.js"]

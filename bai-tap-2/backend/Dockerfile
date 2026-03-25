FROM node:18-alpine
WORKDIR /app
# Cài đặt express và cors trực tiếp để demo nhanh
RUN npm install express cors
COPY server.js .
EXPOSE 5000
CMD ["node", "server.js"]

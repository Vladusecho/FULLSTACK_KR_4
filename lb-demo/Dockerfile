FROM node:18-alpine
WORKDIR /app

# copy package.json first to install deps
COPY package.json package-lock.json* ./
RUN npm install --production || true

# copy app
COPY . .

ENV NODE_ENV=production

EXPOSE 3000

CMD ["node", "src/server.js"]

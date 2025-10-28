# Stage 1: Build
FROM node:18 As builder

WORKDIR /app
COPY package*.json ./

RUN npm i

COPY . .

# Stage 1: Build
FROM node:18-slim
WORKDIR /app
COPY --from=builder /app .
RUN npm install --only=production
EXPOSE 3000
CMD ["npm", "start"]
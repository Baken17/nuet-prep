FROM node:20-alpine

WORKDIR /app/server
COPY server/package*.json ./
RUN npm ci --omit=dev
COPY server/ ./
COPY client/ ../client/

EXPOSE 3000
CMD ["npm", "start"]

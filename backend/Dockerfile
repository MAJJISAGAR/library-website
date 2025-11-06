FROM node:18-alpine

WORKDIR /app

# Copy package files first
COPY package*.json ./

RUN npm install --only=production

# Copy backend source
COPY . .

EXPOSE 5000

CMD ["npm", "start"]
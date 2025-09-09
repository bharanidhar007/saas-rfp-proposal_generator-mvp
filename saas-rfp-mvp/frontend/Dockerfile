FROM node:18
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
# serve static build with a simple server (not included)
CMD ["npx", "serve", "-s", "build", "-l", "3000"]

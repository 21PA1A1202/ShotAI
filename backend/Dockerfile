# ShotsAI/backend/Dockerfile

FROM node:18

# Set working directory
WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm install

# Install dev dependencies (for ts-node-dev)
RUN npm install -D ts-node-dev

# Copy source code
COPY . .

# Expose the backend port
EXPOSE 3001

# Start with hot reload
CMD ["npm", "run", "dev"]

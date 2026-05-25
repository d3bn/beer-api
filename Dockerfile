# --- Stage 1: Base ---
FROM node:22-alpine AS base

WORKDIR /usr/src/app

COPY package*.json ./

# --- Stage 2: Development ---
FROM base AS development

# Install all dependencies (including devDependencies)
RUN npm ci

# Copy source code
COPY . .

# Build the application (needed for production stage)
RUN npm run build

# Default command for development
CMD ["npm", "run", "start:dev"]

# --- Stage 3: Production Build ---
FROM base AS production

ARG NODE_ENV=production
ENV NODE_ENV=${NODE_ENV}

# Install only production dependencies
RUN npm install --only=production

# Copy compiled code from development stage
COPY --from=development /usr/src/app/dist ./dist

# Expose port
EXPOSE 3000

# Start the server
CMD ["node", "dist/main"]

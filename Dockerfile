FROM node:22-alpine AS builder

# Set working directory
WORKDIR /app

# Install dependencies (bash for better compatibility)
RUN apk add --no-cache bash

# Copy package files
COPY package.json package-lock.json ./

# Install production dependencies first
RUN npm ci

# Copy source code
COPY . .

# Run build
RUN npm run build

# ---- Production stage ----
FROM node:22-alpine AS production

WORKDIR /app

# Install bash and tzdata for proper operation
RUN apk add --no-cache bash tzdata

# Copy built artifacts from builder
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

# Copy Prisma schema (runtime data lives in the mounted /app/data volume)
COPY --from=builder /app/prisma ./prisma

# Expose the port Next.js runs on
EXPOSE 3000

# Set environment variables for Next.js
ENV NODE_ENV=production
ENV PORT=3000

# Start the application
CMD ["npm", "start"]
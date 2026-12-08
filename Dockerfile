FROM node:22-alpine

RUN apk add --no-cache libc6-compat openssl

WORKDIR /app

ENV NEXT_TELEMETRY_DISABLED=1

# Install dependencies
COPY package.json package-lock.json* ./
RUN npm install --no-audit --no-fund

# Copy source and build
COPY . .
RUN npx prisma generate
RUN npm run build

ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

RUN mkdir -p /app/db

EXPOSE 3000

# Create/upgrade the SQLite schema, then serve
CMD ["sh", "-c", "npx prisma db push --skip-generate --accept-data-loss && npm run start"]

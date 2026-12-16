# ===============================
# 1️⃣ Base
# ===============================
FROM node:20-alpine AS base
WORKDIR /app

# ===============================
# 2️⃣ Dependencies (build-time only)
# ===============================
FROM base AS deps
RUN apk add --no-cache libc6-compat
COPY package.json package-lock.json ./
RUN npm ci

# ===============================
# 3️⃣ Build
# ===============================
FROM base AS builder
WORKDIR /app

# node_modules ONLY used for build
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# ===============================
# 4️⃣ Runtime (Standalone)
# ===============================
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production

# Copy ONLY the standalone output (includes traced deps)
COPY --from=builder /app/.next/standalone ./

# Copy static & public assets
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public

EXPOSE 4200

# Run Next.js standalone server
CMD ["node", "server.js"]

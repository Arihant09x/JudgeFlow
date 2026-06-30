# Multi-stage Dockerfile for JudgeFlow Next.js Frontend
FROM oven/bun:1.2.2-slim AS base
WORKDIR /app

# Stage 1: Install dependencies
FROM base AS install
RUN mkdir -p /temp/dev
COPY package.json bun.lock /temp/dev/
COPY apps/web/package.json /temp/dev/apps/web/
COPY packages/db/package.json /temp/dev/packages/db/
COPY packages/eslint-config/package.json /temp/dev/packages/eslint-config/
COPY packages/typescript-config/package.json /temp/dev/packages/typescript-config/
COPY packages/ui/package.json /temp/dev/packages/ui/

# Install with frozen lockfile
RUN cd /temp/dev && bun install --frozen-lockfile

# Stage 2: Build Next.js application
FROM base AS builder
# Copy installed dependencies
COPY --from=install /temp/dev/node_modules /app/node_modules
COPY --from=install /temp/dev/apps/web/node_modules /app/apps/web/node_modules
COPY --from=install /temp/dev/packages/ui/node_modules /app/packages/ui/node_modules
COPY --from=install /temp/dev/packages/db/node_modules /app/packages/db/node_modules

# Copy workspace source files
COPY package.json turbo.json /app/
COPY packages /app/packages
COPY apps/web /app/apps/web

# Generate Prisma Client to avoid compilation issues
RUN cd /app/packages/db && bunx prisma generate

# Build Next.js site
ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_ENV=production
RUN bun run build --filter=web

# Stage 3: Production Runner
FROM base AS runner
WORKDIR /app
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"
ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_ENV=production

# Copy built code and configuration
COPY --from=builder /app/package.json /app/turbo.json /app/
COPY --from=builder /app/node_modules /app/node_modules
COPY --from=builder /app/apps/web /app/apps/web
COPY --from=builder /app/packages /app/packages

EXPOSE 3000

# Start production server
CMD ["bun", "run", "--cwd", "apps/web", "start"]

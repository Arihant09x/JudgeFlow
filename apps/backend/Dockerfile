# Multi-stage Dockerfile for JudgeFlow Express Backend
FROM oven/bun:1.2.2-slim AS base
WORKDIR /app

# Stage 1: Install dependencies (caching layer)
FROM base AS install
RUN mkdir -p /temp/dev
COPY package.json bun.lock /temp/dev/
COPY apps/backend/package.json /temp/dev/apps/backend/
COPY packages/db/package.json /temp/dev/packages/db/
COPY packages/eslint-config/package.json /temp/dev/packages/eslint-config/
COPY packages/typescript-config/package.json /temp/dev/packages/typescript-config/
COPY packages/ui/package.json /temp/dev/packages/ui/

# Install with frozen lockfile
RUN cd /temp/dev && bun install --frozen-lockfile

# Stage 2: Build and release
FROM base AS release
# Copy installed node_modules
COPY --from=install /temp/dev/node_modules /app/node_modules
COPY --from=install /temp/dev/apps/backend/node_modules /app/apps/backend/node_modules
COPY --from=install /temp/dev/packages/db/node_modules /app/packages/db/node_modules

# Copy source code files
COPY package.json turbo.json /app/
COPY packages /app/packages
COPY apps/backend /app/apps/backend

# Generate Prisma Client (needed for DB package)
RUN cd /app/packages/db && bunx prisma generate

# Port configuration
ENV PORT=4000
EXPOSE 4000

# Start backend using Bun
CMD ["bun", "run", "--cwd", "apps/backend", "index.ts"]

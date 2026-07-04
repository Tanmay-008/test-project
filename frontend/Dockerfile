FROM node:22-alpine AS build

WORKDIR /app

# Enable pnpm
RUN corepack enable

COPY package.json pnpm-lock.yaml ./

RUN pnpm install --frozen-lockfile

COPY . .

RUN pnpm run build

# ---------------- Production Stage ----------------

FROM node:22-alpine

WORKDIR /app

RUN corepack enable

RUN npm add -g serve
ENV PATH="usr/local/bin:$PATH"

COPY --from=build /app/dist ./dist

EXPOSE 3000

CMD ["serve", "-s", "dist", "-l", "3000"]
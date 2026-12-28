
# Stage 1: Build application
FROM node:24-alpine AS builder

WORKDIR /app

COPY package*.json ./

RUN npm pkg delete scripts.postinstall && npm ci

COPY . .

RUN npm run build


# Stage 2: Production application
#it is used to download node version and name of prodution 
FROM node:24-alpine AS production 
#it is used to Creates and sets /app as the working directory inside the container.
WORKDIR /app
#Sets the environment to production.
ENV NODE_ENV=production

COPY package*.json ./

#- npm ci: Installs dependencies using your lock file.
#- --omit=dev: Skips development dependencies.
#- npm cache clean --force: Cleans npm's cache to reduce image size
RUN npm pkg delete scripts.postinstall \
    && npm ci --omit=dev \
    && npm cache clean --force

COPY --from=builder /app/dist ./dist

USER node

EXPOSE 3000
#It starts your compiled backend server.
CMD ["node", "dist/server.js"]

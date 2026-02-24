FROM node:20-alpine

# Smallest possible base: install git only
RUN apk add --no-cache git

WORKDIR /app

# Copy only what we need for runtime (no build step)
COPY . .

EXPOSE 8080

CMD ["node", "scripts/static-supervisor.js"]

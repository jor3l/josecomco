# Build the React app, then serve it with nginx. Works on amd64 and on a Raspberry Pi (arm64 or armv7).
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund && test -x node_modules/.bin/react-scripts
COPY . .
RUN npm run build

FROM nginx:1.27-alpine
COPY --from=build /app/build /usr/share/nginx/html
COPY docker/default.conf.template /etc/nginx/templates/default.conf.template
COPY docker/15-avatar-config.envsh /docker-entrypoint.d/15-avatar-config.envsh
RUN chmod +x /docker-entrypoint.d/15-avatar-config.envsh \
 && rm -f /etc/nginx/conf.d/default.conf
ENV AVATAR_URL=""
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s CMD wget -q -O /dev/null http://127.0.0.1/ || exit 1

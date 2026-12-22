# nginx:1.31.11-alpine
FROM nginx@sha256:25a0ee122bb000ec1286aa01f6dd34c8e01fb1a2c730e723398c513093cdc2c8 AS builder

WORKDIR /site

# Only what the site needs: no .git, no Font Awesome sources
COPY index.html sw.js ./
COPY css ./css
COPY js ./js
COPY images ./images
COPY fontawesome-free-web/css/all.min.css ./fontawesome-free-web/css/
COPY fontawesome-free-web/webfonts ./fontawesome-free-web/webfonts

# Compress once at build time, served as is by gzip_static
RUN find . -type f \( -name '*.html' -o -name '*.css' -o -name '*.js' \) -exec gzip -9 -k {} +

# nginx:1.31.11-alpine
FROM nginx@sha256:25a0ee122bb000ec1286aa01f6dd34c8e01fb1a2c730e723398c513093cdc2c8

# Security fixes published since the base image was built
RUN apk upgrade --no-cache

COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /site /usr/share/nginx/html

EXPOSE 80

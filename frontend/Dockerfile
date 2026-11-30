# 1. Imagen base: servidor web nginx sobre Linux Alpine
FROM nginx:alpine
LABEL org.opencontainers.image.source=https://github.com/hugogonzzalez/catalogo-docker

# 2. Copiar la web a la carpeta que nginx muestra
COPY . /usr/share/nginx/html

# 3. Documentar el puerto en el que escucha nginx
EXPOSE 80
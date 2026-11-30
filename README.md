# Catálogo textil: frontend + backend Node.js + MongoDB con Docker

Aplicación web de un catálogo textil:

- **Frontend** (HTML, CSS y JS) servido con nginx. Muestra los productos de la API de es-tela.
- **Backend** (Node.js + Express) con registro e inicio de sesión de usuarios.
- **MongoDB**, donde se guardan los usuarios.

Las imágenes están publicadas en GitHub Container Registry:

- `ghcr.io/hugogonzzalez/catalogo-frontend:1.0`: la web (nginx)
- `ghcr.io/hugogonzzalez/catalogo-backend:1.0`: el servidor Node.js
- `ghcr.io/hugogonzzalez/catalogo-mongo:1.0`: MongoDB 7.0 con los usuarios iniciales

## Requisitos

Solo Docker (con Docker Compose). No hace falta instalar Node.js ni MongoDB.

## Puesta en marcha

```bash
git clone https://github.com/hugogonzzalez/catalogo-docker.git
cd catalogo-docker
cp .env.example .env        # y edita .env para poner tu propia contraseña
docker compose pull         # descarga las imágenes desde ghcr.io
docker compose up -d        # arranca MongoDB, el backend y el frontend
```

Abre http://localhost:8080

## Parar

```bash
docker compose down         # para y borra los contenedores (los datos se conservan)
docker compose down -v      # además BORRA los datos (vuelven los usuarios iniciales)
```
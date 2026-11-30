#!/bin/bash
# Se ejecuta SOLO la primera vez que arranca el contenedor (volumen vacío).
# Importa usuarios.json en la colección "usuarios" de la base de datos "catalogo-textil".
set -e

mongoimport \
  --username "$MONGO_INITDB_ROOT_USERNAME" \
  --password "$MONGO_INITDB_ROOT_PASSWORD" \
  --authenticationDatabase admin \
  --db catalogo-textil --collection usuarios \
  --jsonArray --file /docker-entrypoint-initdb.d/usuarios.json
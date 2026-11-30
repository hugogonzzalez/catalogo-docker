# MongoDB 7.0, la misma versión que usa la guía
FROM mongo:7.0

# Los datos y el script de carga, en la carpeta que MongoDB ejecuta al inicializarse
COPY usuarios.json 01-importar-usuarios.sh /docker-entrypoint-initdb.d/
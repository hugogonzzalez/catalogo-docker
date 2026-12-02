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

## 🚀 Puesta en marcha paso a paso

### 1️⃣ Descargar el proyecto

Ve a la carpeta donde quieras guardarlo (por ejemplo, el **Escritorio**) y clona el repositorio:

```bash
cd ~/Desktop
git clone https://github.com/hugogonzzalez/catalogo-docker.git
cd catalogo-docker
```

> [!TIP]
> En **Windows**, ejecuta todos los comandos en **Git Bash**, no en PowerShell.

---

### 2️⃣ Crear el archivo `.env` con tu contraseña

El proyecto necesita un **usuario** y una **contraseña** para MongoDB. Por seguridad, **no están en GitHub**: tienes que crearlos tú a partir de la plantilla `.env.example`.

```bash
cp .env.example .env
```

Abre el archivo `.env` para editarlo:

| Sistema | Comando | Cómo guardar |
|---|---|---|
| 🪟 Windows | `notepad .env` | `Ctrl + S` y cerrar |
| 🐧 Linux / 🍎 Mac | `nano .env` | `Ctrl + O`, `Enter` y `Ctrl + X` para salir |

Cambia `cambia_esta_clave` por una contraseña inventada:

```env
MONGO_USER=admin
MONGO_PASSWORD=Mi_Clave_2026
```

> [!WARNING]
> **No uses estos caracteres en la contraseña:** `@` `:` `/` `?` `#`
> La contraseña va dentro de la dirección de conexión a MongoDB y esos caracteres la rompen.

---

### 3️⃣ Descargar las imágenes

```bash
docker compose pull
```

✅ Las tres imágenes tienen que salir con **`Pulled`**. Eso significa que se han descargado **ya hechas** desde ghcr.io: no se construyen en tu ordenador.

---

### 4️⃣ Arrancar la aplicación

```bash
docker compose up -d
```

| Parte | Qué hace |
|---|---|
| `up` | Crea y arranca los tres contenedores |
| `-d` | Los deja funcionando en segundo plano |

> [!NOTE]
> MongoDB tarda unos segundos en estar listo. El backend **espera** a que MongoDB esté preparado antes de arrancar, así que es normal que tarde un poco.

---

### 5️⃣ Abrir la web

Abre en el navegador 👉 **http://localhost:8080**

---

## ✅ Comprobar que todo funciona

### 📦 Estado de los contenedores

```bash
docker compose ps
```

Tiene que salir:

| Contenedor | Estado esperado | Significado |
|---|---|---|
| `mongo` | `(healthy)` | MongoDB está listo |
| `backend` | `Up` | El servidor Node.js está en marcha |
| `frontend` | `Up` | La web (nginx) está en marcha |

### 📝 Mensajes del backend

```bash
docker compose logs backend
```

Tiene que poner:

```text
Servidor en puerto 3000
Conectado a MongoDB
```

> [!TIP]
> Si sale **`Conectado a MongoDB`**, el backend ha encontrado la base de datos por la red interna de Docker. ¡Todo listo! 🎉

## Parar

```bash
docker compose down         # para y borra los contenedores (los datos se conservan)
docker compose down -v      # además BORRA los datos (vuelven los usuarios iniciales)
```

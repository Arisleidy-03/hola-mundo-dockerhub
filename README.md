# Hola mundo con Docker, GitHub Actions y Render

Aplicación web "Hola mundo" hecha en Node.js, empaquetada en una imagen de Docker con un `Dockerfile` y publicada en Docker Hub. Con GitHub Actions, cada cambio en `main` se publica en Docker Hub y se despliega en Render de forma automática.

**Imagen en Docker Hub:** https://hub.docker.com/r/arisleidy03/hola-mundo

**Aplicación en producción (Render):** https://hola-mundo-arisleidy.onrender.com

## Objetivo

Recorrer el ciclo completo de DevOps con una aplicación sencilla: crear la aplicación, construir su imagen con Docker, publicarla en Docker Hub y automatizar la publicación y el despliegue a producción con GitHub Actions y Render.

## Tecnologías utilizadas

| Herramienta | Uso |
|---|---|
| Node.js 22 | Lenguaje de la aplicación (módulo `http`, sin dependencias externas) |
| Docker | Construir la imagen y ejecutar el contenedor |
| Docker Hub | Publicar la imagen |
| Git y GitHub | Control de versiones del código |
| GitHub Actions | Automatizar la construcción, la publicación y el despliegue |
| Render | Ejecutar la aplicación en producción |

## Estructura del proyecto

```
hola-mundo-dockerhub/
├── .github/
│   └── workflows/
│       └── ci-cd.yml   # Workflow de GitHub Actions (Docker Hub y Render)
├── app.js           # Servidor web que muestra la página Hola mundo
├── package.json     # Datos de la aplicación y comando de inicio
├── Dockerfile       # Instrucciones para construir la imagen
├── .dockerignore    # Archivos que no se copian a la imagen
├── capturas/        # Capturas de la aplicación y del pipeline
└── README.md
```

## Desarrollo de la práctica

### 1. Aplicación web Hola mundo

`app.js` crea un servidor web con el módulo `http` de Node.js que escucha en el puerto 3000 y responde con una página que dice "Hola mundo". Abajo muestra el nombre del contenedor, la versión de Node y la versión de la imagen (el commit con el que se construyó), para comprobar que se está ejecutando dentro de Docker y qué versión está desplegada.

### 2. Dockerfile e imagen

```dockerfile
FROM node:22-alpine
WORKDIR /app
ARG VERSION=local
ENV VERSION=$VERSION
COPY package.json app.js ./
EXPOSE 3000
CMD ["node", "app.js"]
```

| Instrucción | Descripción |
|---|---|
| `FROM node:22-alpine` | Usa una imagen ligera de Node.js como base |
| `WORKDIR /app` | Define la carpeta de trabajo dentro del contenedor |
| `ARG` / `ENV VERSION` | Recibe la versión al construir la imagen y la deja disponible para la aplicación (si no se indica, vale `local`) |
| `COPY` | Copia los archivos de la aplicación a la imagen |
| `EXPOSE 3000` | Indica el puerto en el que escucha la aplicación |
| `CMD` | Comando que inicia la aplicación al arrancar el contenedor |

Construir la imagen:

```bash
docker build -t hola-mundo:1.0 .
```

Probarla localmente:

```bash
docker run -d --name hola-mundo -p 3000:3000 hola-mundo:1.0
```

Luego se abre `http://localhost:3000` en el navegador.

### 3. Publicación en Docker Hub

Iniciar sesión en Docker Hub:

```bash
docker login -u arisleidy03
```

Etiquetar la imagen con el usuario de Docker Hub y subirla:

```bash
docker tag hola-mundo:1.0 arisleidy03/hola-mundo:1.0
docker tag hola-mundo:1.0 arisleidy03/hola-mundo:latest
docker push arisleidy03/hola-mundo:1.0
docker push arisleidy03/hola-mundo:latest
```

## Ejecutar la imagen desde Docker Hub

Cualquier persona con Docker puede descargar y ejecutar la aplicación sin tener el código:

```bash
docker run -d -p 3000:3000 arisleidy03/hola-mundo:latest
```

Y abrir `http://localhost:3000`.

## CI/CD con GitHub Actions

Cada vez que se hace `push` a la rama `main`, GitHub Actions construye la imagen, la sube a Docker Hub y despliega la nueva versión en Render, sin pasos manuales. El workflow está en `.github/workflows/ci-cd.yml` y también se puede ejecutar a mano desde la pestaña **Actions** (`workflow_dispatch`).

### Jobs del workflow

| Job | Qué hace |
|---|---|
| `construir-y-publicar` | Descarga el código, inicia sesión en Docker Hub, construye la imagen y la sube con dos etiquetas: `latest` y el SHA del commit |
| `desplegar` | Se ejecuta solo si el job anterior termina bien. Llama a la API de Render para desplegar la imagen del commit que se acaba de subir |

### Secrets utilizados

Las claves no están en el código: se guardan como *secrets* del repositorio en **Settings → Secrets and variables → Actions**.

| Secret | Para qué se usa |
|---|---|
| `DOCKERHUB_USERNAME` | Usuario de Docker Hub |
| `DOCKERHUB_TOKEN` | Token de acceso de Docker Hub con permiso de lectura y escritura |
| `RENDER_API_KEY` | API key de Render para iniciar el despliegue |
| `RENDER_SERVICE_ID` | Identificador del servicio web en Render |

### Despliegue en Render

El servicio web `hola-mundo-arisleidy` se creó en Render con la opción **Existing Image**, usando la imagen `docker.io/arisleidy03/hola-mundo:latest` en el plan Free. Después, en cada ejecución, el job `desplegar` le indica a Render qué imagen usar (`arisleidy03/hola-mundo:<SHA del commit>`).

El workflow le pasa el SHA del commit a la imagen como argumento de construcción (`VERSION`), y la página lo muestra en el pie con sus primeros 7 caracteres. Así se puede comprobar en producción qué commit está desplegado.

En el plan Free el servicio se apaga si no recibe visitas, por eso la primera carga puede tardar alrededor de un minuto.

**Producción:** https://hola-mundo-arisleidy.onrender.com

### Resultado del pipeline

Ejecución exitosa en GitHub Actions: los dos jobs terminan en verde para el commit `ce11065`.

![Ejecución exitosa del workflow en GitHub Actions](capturas/github-actions-exitoso.png)

Aplicación desplegada en Render mostrando la versión `ce11065`, el mismo commit de la ejecución anterior:

![Aplicación Hola mundo desplegada en Render](capturas/app-en-render.png)

## Resultado

Aplicación funcionando dentro del contenedor:

![Aplicación Hola mundo funcionando](capturas/app-hola-mundo.png)

Imagen publicada en Docker Hub con las etiquetas `1.0` y `latest`:

```
$ docker push arisleidy03/hola-mundo:1.0
The push refers to repository [docker.io/arisleidy03/hola-mundo]
0de6aaa42d02: Pushed
916b0eb93fde: Pushed
...
1.0: digest: sha256:0357d98897a72cc6f6194923179b312346dd1d99d9a57c249dad0202b9ffed5c size: 856

$ docker push arisleidy03/hola-mundo:latest
latest: digest: sha256:0357d98897a72cc6f6194923179b312346dd1d99d9a57c249dad0202b9ffed5c size: 856
```

## Autora

Arisleidy Melo - 2025-1044

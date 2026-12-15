# Imagen base ligera de Node.js
FROM node:22-alpine

# Carpeta de trabajo dentro del contenedor
WORKDIR /app

# Versión de la imagen (el pipeline le pasa el commit)
ARG VERSION=local
ENV VERSION=$VERSION

# Copiar los archivos de la aplicación
COPY package.json app.js ./

# Puerto en el que escucha la aplicación
EXPOSE 3000

# Comando para iniciar la aplicación
CMD ["node", "app.js"]

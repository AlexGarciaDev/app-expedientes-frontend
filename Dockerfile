# Dockerfile (frontend React + Vite)

# Etapa de build
FROM node:20-alpine AS build
WORKDIR /app

# Copiar archivo de dependencias
COPY package*.json ./

# Instalar dependencias
RUN npm ci

# Copiar resto del código
COPY . .

# Argumento para la URL de la API
ARG VITE_API_BASE_URL
ENV VITE_API_BASE_URL=${VITE_API_BASE_URL}

# Build de producción
RUN npm run build

# Etapa de runtime: nginx para servir estáticos
FROM nginx:alpine

# Copiar configuración de Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copiar build a la carpeta de nginx
COPY --from=build /app/dist /usr/share/nginx/html

# Puerto donde servirá el front
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]

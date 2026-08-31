# 🎮 Media Library Management System

Sistema de gestión de biblioteca de medios (juegos/películas) construido con microservicios utilizando Docker.

## 📋 Tecnologías

- **Frontend:** Angular 17 + Nginx
- **Backend:** Spring Boot 3.2 + JPA
- **Base de Datos:** PostgreSQL 16
- **Microservicio Python:** Flask (Sistema de recomendaciones)
- **Containerización:** Docker + Docker Compose
- **CI/CD:** GitHub Actions

## 🏗️ Arquitectura

```
┌─────────────┐     ┌──────────────┐     ┌─────────────┐
│   Angular   │────▶│ Spring Boot  │────▶│ PostgreSQL  │
│  (Frontend) │     │  (Backend)   │     │    (DB)     │
│   Port 4200 │     │   Port 8080  │     │  Port 5432  │
└─────────────┘     └──────────────┘     └─────────────┘
       │                    │
       │            ┌───────▼────────┐
       └───────────▶│  Python Flask  │
                    │ (Recommender)  │
                    │   Port 5000    │
                    └────────────────┘
```

## 🚀 Inicio Rápido

### Prerrequisitos

- Docker Desktop instalado
- Git
- Cuenta en Docker Hub (para CI/CD)

### Opción 1: Usar imágenes de Docker Hub (Recomendado para demo)

```bash
# Clonar el repositorio
git clone https://github.com/TU-USUARIO/media-management-docker.git
cd media-management-docker

# Configurar variable de entorno
export DOCKER_USERNAME=tu-usuario-dockerhub  # Linux/Mac
set DOCKER_USERNAME=tu-usuario-dockerhub     # Windows CMD
$env:DOCKER_USERNAME="tu-usuario-dockerhub"  # Windows PowerShell

# Descargar imágenes y levantar servicios
docker-compose pull
docker-compose up -d

# Ver logs
docker-compose logs -f
```

### Opción 2: Build local

```bash
# Clonar el repositorio
git clone https://github.com/TU-USUARIO/media-management-docker.git
cd media-management-docker

# Construir y levantar todos los servicios
docker-compose up --build -d

# Ver logs
docker-compose logs -f
```

## 🌐 Acceso a los Servicios

Una vez que los contenedores estén corriendo:

- **Frontend Angular:** http://localhost:4200
- **Backend API:** http://localhost:8080/api/media
- **Python Recommendations API:** http://localhost:5000
- **PostgreSQL:** localhost:5432

## 📡 Endpoints Principales

### Backend (Spring Boot)

```bash
# Obtener todos los medios
GET http://localhost:8080/api/media

# Obtener por ID
GET http://localhost:8080/api/media/{id}

# Crear nuevo medio
POST http://localhost:8080/api/media
Content-Type: application/json
{
  "titulo": "The Legend of Zelda",
  "tipo": "Aventura",
  "anio": 2017,
  "calificacion": 9.5,
  "visto": false
}

# Actualizar medio
PUT http://localhost:8080/api/media/{id}

# Eliminar medio
DELETE http://localhost:8080/api/media/{id}

# Filtrar por tipo
GET http://localhost:8080/api/media/tipo/Aventura

# Filtrar por estado visto
GET http://localhost:8080/api/media/visto/true
```

### Python Service (Recomendaciones)

```bash
# Health check
GET http://localhost:5000/health

# Obtener recomendaciones aleatorias
GET http://localhost:5000/recommendations?count=5

# Obtener recomendaciones basadas en un juego
GET http://localhost:5000/recommendations/{game_id}

# Obtener estadísticas
GET http://localhost:5000/stats

# Recomendaciones por género
GET http://localhost:5000/recommendations/by-genre/Aventura
```

## 🛠️ Comandos Útiles

```bash
# Ver contenedores corriendo
docker-compose ps

# Ver logs de un servicio específico
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f python-service
docker-compose logs -f postgres-db

# Detener todos los servicios
docker-compose down

# Detener y eliminar volúmenes (⚠️ Elimina datos de BD)
docker-compose down -v

# Reconstruir un servicio específico
docker-compose build backend
docker-compose up -d backend

# Escalar servicios (ejemplo)
docker-compose up -d --scale python-service=3
```

## 🔧 Desarrollo

### Estructura del Proyecto

```
media-management-docker/
├── backend/                 # Spring Boot API
│   ├── src/
│   ├── pom.xml
│   └── Dockerfile
├── frontend/                # Angular App
│   ├── src/
│   ├── package.json
│   └── Dockerfile
├── python-service/          # Flask Recommendations API
│   ├── app.py
│   ├── requirements.txt
│   └── Dockerfile
├── .github/
│   └── workflows/
│       └── docker-publish.yml  # CI/CD Pipeline
├── docker-compose.yml
└── README.md
```

### Modificar Código

1. Realiza cambios en el código fuente
2. Reconstruye la imagen:
   ```bash
   docker-compose build <service-name>
   ```
3. Reinicia el servicio:
   ```bash
   docker-compose up -d <service-name>
   ```

## 🔄 CI/CD con GitHub Actions

El proyecto incluye un workflow de GitHub Actions que automáticamente:

1. ✅ Construye las imágenes Docker
2. ✅ Las publica en Docker Hub
3. ✅ Crea tags con `latest` y el SHA del commit

### Configuración de Secrets

En tu repositorio de GitHub:

1. Ve a **Settings** → **Secrets and variables** → **Actions**
2. Agrega los siguientes secrets:
   - `DOCKER_USERNAME`: Tu usuario de Docker Hub
   - `DOCKER_HUB_TOKEN`: Token de acceso de Docker Hub

### Generar Docker Hub Token

1. Ve a [Docker Hub](https://hub.docker.com/)
2. Settings → Security → New Access Token
3. Copia el token generado

## 🐳 Imágenes Docker Hub

Las imágenes están disponibles en:

- `tuusuario/media-backend:latest`
- `tuusuario/media-frontend:latest`
- `tuusuario/media-python:latest`

## 🧪 Testing

### Probar Backend

```bash
# Health check
curl http://localhost:8080/actuator/health

# Crear un juego de prueba
curl -X POST http://localhost:8080/api/media \
  -H "Content-Type: application/json" \
  -d '{
    "titulo": "Elden Ring",
    "tipo": "RPG",
    "anio": 2022,
    "calificacion": 9.8,
    "visto": false
  }'

# Listar todos
curl http://localhost:8080/api/media
```

### Probar Python Service

```bash
# Health check
curl http://localhost:5000/health

# Obtener recomendaciones
curl http://localhost:5000/recommendations?count=3

# Obtener estadísticas
curl http://localhost:5000/stats
```

## 🐛 Troubleshooting

### Puerto ya en uso

Si obtienes error de puerto en uso:

```bash
# Verificar qué proceso usa el puerto
# Windows
netstat -ano | findstr :8080

# Linux/Mac
lsof -i :8080

# Cambiar el puerto en docker-compose.yml
ports:
  - "8081:8080"  # Usar puerto diferente
```

### Contenedor no inicia

```bash
# Ver logs detallados
docker-compose logs <service-name>

# Ver estado de los contenedores
docker-compose ps

# Reiniciar servicio
docker-compose restart <service-name>
```

### Base de datos no se conecta

```bash
# Verificar que PostgreSQL esté healthy
docker-compose ps

# Ver logs de PostgreSQL
docker-compose logs postgres-db

# Recrear volumen (⚠️ Elimina datos)
docker-compose down -v
docker-compose up -d
```

## 📝 Licencia

Este proyecto es parte de un ejercicio académico sobre containerización con Docker.

## 👥 Autor

[Tu Nombre] - Proyecto Final Docker

## 🙏 Agradecimientos

- Profesor [Nombre del Profesor]
- Materia: Contenedores/Docker
- Universidad/Institución

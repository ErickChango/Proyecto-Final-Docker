# 🚀 Guía de Configuración Completa

Esta guía te llevará paso a paso desde cero hasta tener el proyecto funcionando completamente.

## 📋 Tabla de Contenidos

1. [Requisitos Previos](#requisitos-previos)
2. [Configuración de Docker Hub](#configuración-de-docker-hub)
3. [Configuración de GitHub Secrets](#configuración-de-github-secrets)
4. [Build y Ejecución Local](#build-y-ejecución-local)
5. [Verificación de Funcionamiento](#verificación-de-funcionamiento)
6. [Push a GitHub y CI/CD](#push-a-github-y-cicd)
7. [Demostración para el Profesor](#demostración-para-el-profesor)

---

## 1️⃣ Requisitos Previos

### Software Necesario

✅ **Docker Desktop** (versión 20.10 o superior)
- Windows: https://www.docker.com/products/docker-desktop
- Después de instalar, asegúrate de que Docker Desktop esté corriendo

✅ **Git** 
- Windows: https://git-scm.com/download/win
- Verifica: `git --version`

✅ **Editor de Código** (opcional pero recomendado)
- Visual Studio Code: https://code.visualstudio.com/

### Cuentas Necesarias

✅ **Cuenta de Docker Hub** (GRATUITA)
- Registrarse: https://hub.docker.com/signup

✅ **Cuenta de GitHub** 
- Registrarse: https://github.com/signup

---

## 2️⃣ Configuración de Docker Hub

### Paso 1: Crear Cuenta en Docker Hub

1. Ve a https://hub.docker.com/signup
2. Completa el formulario de registro
3. Verifica tu correo electrónico
4. Inicia sesión

### Paso 2: Crear Repositorios

Crea 3 repositorios públicos en Docker Hub:

1. **Ir a:** https://hub.docker.com/repository/create
2. **Crear repositorio 1:**
   - Name: `media-backend`
   - Visibility: **Public**
   - Click "Create"

3. **Crear repositorio 2:**
   - Name: `media-frontend`
   - Visibility: **Public**
   - Click "Create"

4. **Crear repositorio 3:**
   - Name: `media-python`
   - Visibility: **Public**
   - Click "Create"

### Paso 3: Generar Access Token

1. Ve a: https://hub.docker.com/settings/security
2. Click en **"New Access Token"**
3. Detalles del token:
   - Description: `github-actions-token`
   - Access permissions: **Read, Write, Delete**
4. Click **"Generate"**
5. **⚠️ IMPORTANTE:** Copia el token y guárdalo en un lugar seguro
   - Solo se muestra una vez
   - Lo necesitarás para GitHub Secrets

---

## 3️⃣ Configuración de GitHub Secrets

### Paso 1: Crear/Subir Repositorio en GitHub

Si aún no has subido tu proyecto:

```bash
# Inicializar git (si no está inicializado)
cd "c:\Users\lara4\Documents\Docker taller1"
git init

# Agregar todos los archivos
git add .
git commit -m "Initial commit - Docker microservices project"

# Crear repositorio en GitHub (en el navegador)
# Ve a: https://github.com/new
# Nombre sugerido: media-management-docker
# Visibility: Public

# Conectar con el repositorio remoto
git remote add origin https://github.com/TU-USUARIO/media-management-docker.git
git branch -M main
git push -u origin main
```

### Paso 2: Configurar Secrets en GitHub

1. Ve a tu repositorio en GitHub
2. Click en **Settings** (arriba a la derecha)
3. En el menú lateral: **Secrets and variables** → **Actions**
4. Click **"New repository secret"**

**Secret 1: DOCKER_USERNAME**
- Name: `DOCKER_USERNAME`
- Secret: `tu-usuario-de-dockerhub` (sin comillas)
- Click "Add secret"

**Secret 2: DOCKER_HUB_TOKEN**
- Name: `DOCKER_HUB_TOKEN`
- Secret: `pega-el-token-que-copiaste` (sin comillas)
- Click "Add secret"

### Verificar Secrets

Deberías ver 2 secrets:
- ✅ DOCKER_USERNAME
- ✅ DOCKER_HUB_TOKEN

---

## 4️⃣ Build y Ejecución Local

### Paso 1: Verificar que Docker Desktop está corriendo

```bash
# Windows PowerShell
docker --version
docker ps
```

Deberías ver la versión de Docker y una lista de contenedores (puede estar vacía).

### Paso 2: Configurar variable de entorno

**Windows PowerShell:**
```powershell
$env:DOCKER_USERNAME = "tu-usuario-dockerhub"
```

**Windows CMD:**
```cmd
set DOCKER_USERNAME=tu-usuario-dockerhub
```

**Linux/Mac:**
```bash
export DOCKER_USERNAME=tu-usuario-dockerhub
```

### Paso 3: Construir imágenes

```bash
cd "c:\Users\lara4\Documents\Docker taller1"
docker-compose build
```

Esto tomará 5-10 minutos la primera vez. Verás:
- ✅ Building backend
- ✅ Building frontend  
- ✅ Building python-service

### Paso 4: Levantar servicios

```bash
docker-compose up -d
```

### Paso 5: Verificar que todo está corriendo

```bash
docker-compose ps
```

Deberías ver 4 contenedores con estado "Up":
- ✅ media-backend (port 8080)
- ✅ media-frontend (port 4200)
- ✅ media-python-service (port 5000)
- ✅ media-postgres-db (port 5432)

---

## 5️⃣ Verificación de Funcionamiento

### Prueba 1: Frontend Angular

1. Abre tu navegador
2. Ve a: http://localhost:4200
3. Deberías ver la aplicación Game Library Manager

### Prueba 2: Backend Spring Boot

```bash
# En navegador o con curl
curl http://localhost:8080/api/media
```

Respuesta esperada: Lista vacía `[]` o lista de medios en JSON

### Prueba 3: Python Service

```bash
# En navegador o con curl
curl http://localhost:5000/health
```

Respuesta esperada:
```json
{
  "status": "healthy",
  "service": "python-recommendations"
}
```

### Prueba 4: Obtener recomendaciones

```bash
curl http://localhost:5000/recommendations?count=3
```

Deberías ver una lista de juegos recomendados.

### Prueba 5: Crear un medio en el backend

```bash
curl -X POST http://localhost:8080/api/media \
  -H "Content-Type: application/json" \
  -d "{\"titulo\":\"Elden Ring\",\"tipo\":\"RPG\",\"anio\":2022,\"calificacion\":9.8,\"visto\":false}"
```

Luego verifica que se creó:
```bash
curl http://localhost:8080/api/media
```

---

## 6️⃣ Push a GitHub y CI/CD

### Paso 1: Commit y Push

```bash
git add .
git commit -m "Complete Docker microservices setup"
git push origin main
```

### Paso 2: Ver GitHub Actions ejecutándose

1. Ve a tu repositorio en GitHub
2. Click en la pestaña **"Actions"** (arriba)
3. Deberías ver un workflow ejecutándose
4. Click en el workflow para ver detalles
5. Espera a que termine (5-10 minutos)
6. Debería mostrar un check verde ✅

### Paso 3: Verificar imágenes en Docker Hub

1. Ve a: https://hub.docker.com/u/tu-usuario
2. Deberías ver tus 3 repositorios:
   - media-backend
   - media-frontend
   - media-python
3. Click en cada uno para verificar:
   - Tag `latest` existe
   - Tag con SHA del commit existe

---

## 7️⃣ Demostración para el Profesor

### Preparación (5 minutos antes)

```bash
# Detener contenedores locales
docker-compose down

# Limpiar imágenes locales (opcional)
docker system prune -a
```

### Durante la Demostración

**1. Mostrar Repositorio GitHub (2 min)**
- Estructura de carpetas
- docker-compose.yml
- Workflow de GitHub Actions

**2. Mostrar Docker Hub (1 min)**
- Tus 3 repositorios públicos
- Imágenes con múltiples tags

**3. Clonar y Ejecutar (5 min)**

```bash
# En directorio nuevo
git clone https://github.com/TU-USUARIO/media-management-docker.git
cd media-management-docker

# Configurar variable
$env:DOCKER_USERNAME = "tu-usuario"

# Descargar y ejecutar
docker-compose pull
docker-compose up -d

# Mostrar contenedores
docker-compose ps
```

**4. Probar Funcionalidad (3 min)**
- Abrir http://localhost:4200 (Frontend)
- Abrir http://localhost:8080/api/media (Backend)
- Abrir http://localhost:5000 (Python)

**5. Mostrar CI/CD en Acción (3 min)**

```bash
# Hacer cambio pequeño
echo "# Updated by demo" >> README.md
git add README.md
git commit -m "Demo update"
git push origin main

# Mostrar workflow ejecutándose en GitHub
# Ir a: https://github.com/TU-USUARIO/tu-repo/actions
```

**6. Explicar Arquitectura (2 min)**
- 4 tecnologías integradas
- Comunicación entre servicios
- Docker networking
- Volúmenes para persistencia

---

## 🐛 Solución de Problemas Comunes

### Problema: "Docker daemon not running"

**Solución:** 
1. Abre Docker Desktop
2. Espera a que el icono esté en verde
3. Ejecuta: `docker ps`

### Problema: "Port already in use"

**Solución:**
```bash
# Ver qué proceso usa el puerto
netstat -ano | findstr :8080

# Cambiar puerto en docker-compose.yml
ports:
  - "8081:8080"  # Nuevo puerto
```

### Problema: "Cannot pull image"

**Solución:**
```bash
# Verificar que DOCKER_USERNAME está configurado
echo $env:DOCKER_USERNAME  # PowerShell
echo %DOCKER_USERNAME%     # CMD

# Hacer build local en lugar de pull
docker-compose build
docker-compose up -d
```

### Problema: "GitHub Actions falla"

**Verificar:**
- ✅ Secrets configurados correctamente
- ✅ Token de Docker Hub válido
- ✅ Repositorios en Docker Hub existen
- ✅ Nombres coinciden

---

## ✅ Checklist Final

Antes de la entrega, verifica:

- [ ] Docker Desktop instalado y corriendo
- [ ] 3 repositorios en Docker Hub creados
- [ ] Token de Docker Hub generado
- [ ] GitHub Secrets configurados (DOCKER_USERNAME, DOCKER_HUB_TOKEN)
- [ ] `docker-compose build` funciona sin errores
- [ ] `docker-compose up` levanta los 4 servicios
- [ ] Frontend accesible en http://localhost:4200
- [ ] Backend accesible en http://localhost:8080
- [ ] Python service accesible en http://localhost:5000
- [ ] GitHub Actions se ejecuta exitosamente
- [ ] Imágenes aparecen en Docker Hub con tags
- [ ] README.md completo y actualizado
- [ ] Proyecto probado desde clon fresco

---

## 📞 Contacto y Soporte

Si tienes problemas:
1. Revisa los logs: `docker-compose logs <service-name>`
2. Consulta la documentación de Docker
3. Revisa el README.md principal

---

**¡Buena suerte con tu proyecto! 🚀**

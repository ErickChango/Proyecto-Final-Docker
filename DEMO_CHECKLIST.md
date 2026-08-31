# 🎯 Checklist de Demostración - Proyecto Final Docker

## 📅 Antes de la Presentación

### Día Anterior

- [ ] Verificar que Docker Desktop está instalado y funciona
- [ ] Probar `docker-compose up` completo
- [ ] Verificar que GitHub Actions ejecutó exitosamente
- [ ] Confirmar que imágenes están en Docker Hub
- [ ] Probar clonado fresco del repositorio
- [ ] Preparar laptop con batería cargada
- [ ] Verificar conexión a internet (WiFi backup)

### 2 Horas Antes

- [ ] Limpiar sistema: `docker system prune`
- [ ] Probar demo completa una vez más
- [ ] Tener repositorio GitHub abierto en una pestaña
- [ ] Tener Docker Hub abierto en otra pestaña
- [ ] Preparar comandos en un archivo .txt para copiar/pegar

### 30 Minutos Antes

- [ ] Detener todos los contenedores: `docker-compose down`
- [ ] Cerrar aplicaciones innecesarias
- [ ] Aumentar tamaño de fuente del terminal
- [ ] Verificar que proyector/pantalla funciona
- [ ] Tener PowerShell abierto en el directorio del proyecto

---

## 🎬 Durante la Demostración (15 minutos)

### Parte 1: Introducción (2 min)

**Decir:**
> "Voy a demostrar un sistema de microservicios containerizado con Docker que integra 4 tecnologías: Angular, Spring Boot, PostgreSQL y Python."

**Mostrar:**
- [ ] Estructura del proyecto en VS Code o explorador
- [ ] docker-compose.yml abierto

### Parte 2: Arquitectura (2 min)

**Explicar:**
> "La arquitectura consiste en:
> - Frontend Angular en puerto 4200
> - Backend Spring Boot API en puerto 8080
> - Base de datos PostgreSQL en puerto 5432
> - Microservicio Python de recomendaciones en puerto 5000"

**Mostrar:**
- [ ] Diagrama en README.md

### Parte 3: Docker Hub (2 min)

**Mostrar:**
- [ ] Navegar a Docker Hub: https://hub.docker.com
- [ ] Mostrar los 3 repositorios públicos:
  - [ ] media-backend
  - [ ] media-frontend
  - [ ] media-python
- [ ] Click en uno para mostrar tags (latest + SHA)

### Parte 4: GitHub y CI/CD (2 min)

**Mostrar:**
- [ ] Repositorio en GitHub
- [ ] Carpeta `.github/workflows/`
- [ ] Pestaña **Actions**
- [ ] Último workflow exitoso (check verde)

### Parte 5: Ejecución en Vivo (5 min)

**Comandos a ejecutar:**

```powershell
# 1. Configurar variable de entorno
$env:DOCKER_USERNAME = "tu-usuario"

# 2. Levantar servicios
docker-compose up -d

# 3. Verificar contenedores
docker-compose ps
```

**Verificar que muestra:**
- [ ] 4 contenedores con estado "Up"
- [ ] Puertos correctos mapeados

### Parte 6: Probar Funcionalidad (4 min)

**1. Frontend Angular**
- [ ] Abrir navegador: http://localhost:4200
- [ ] Mostrar interfaz cargada

**2. Backend Spring Boot**
- [ ] Abrir nueva pestaña: http://localhost:8080/api/media
- [ ] Mostrar respuesta JSON

**3. Python Service**
- [ ] Abrir nueva pestaña: http://localhost:5000
- [ ] Mostrar respuesta JSON

**4. (Opcional) Crear un registro**

En terminal:
```bash
curl -X POST http://localhost:8080/api/media -H "Content-Type: application/json" -d "{\"titulo\":\"Demo Game\",\"tipo\":\"Acción\",\"anio\":2024,\"calificacion\":9.0,\"visto\":false}"
```

- [ ] Recargar http://localhost:8080/api/media
- [ ] Mostrar nuevo registro creado

### Parte 7: Demostrar CI/CD (3 min)

**Hacer cambio en vivo:**

```bash
# En terminal
echo "# Demo update" >> README.md
git add README.md
git commit -m "Live demo update"
git push origin main
```

**Mostrar:**
- [ ] Ir a GitHub Actions
- [ ] Mostrar nuevo workflow iniciando
- [ ] Explicar que esto build y publica automáticamente

### Parte 8: Cierre (1 min)

**Decir:**
> "En resumen:
> - 4 tecnologías integradas con Docker
> - CI/CD automático con GitHub Actions
> - Imágenes disponibles públicamente en Docker Hub
> - Cualquiera puede clonar y ejecutar con docker-compose up"

**Comandos de cierre:**
```bash
# Mostrar logs
docker-compose logs --tail=10

# Detener servicios
docker-compose down
```

---

## 🎤 Frases Clave para la Demo

### Al inicio:
- "Este proyecto demuestra containerización de microservicios"
- "Cumple con todos los requisitos: 4 tecnologías, Docker Compose, y CI/CD"

### Durante ejecución:
- "Como pueden ver, con un solo comando levantamos todos los servicios"
- "Los contenedores se comunican a través de una red de Docker"
- "La base de datos usa un volumen para persistencia"

### Al mostrar CI/CD:
- "Cada push a GitHub dispara automáticamente el build de las imágenes"
- "Las imágenes se publican en Docker Hub con tags latest y SHA del commit"
- "Esto permite versionado y rollbacks si es necesario"

### Al cerrar:
- "El profesor puede clonar el repo y ejecutar docker-compose up"
- "Todas las dependencias están containerizadas"
- "No se requiere instalación de Node, Java ni Python en la máquina host"

---

## ⚠️ Plan B - Si Algo Falla

### Si Docker no inicia:
- "Tengo screenshots preparados que muestran la ejecución exitosa"
- Mostrar capturas de `docker ps` y navegadores

### Si internet falla:
- Usar imágenes locales ya descargadas
- "Como pueden ver, las imágenes ya están construidas localmente"

### Si puerto está ocupado:
```bash
# Cambiar puerto rápidamente
# Editar docker-compose.yml
ports:
  - "4201:80"  # Para frontend
```

### Si GitHub Actions no carga:
- Tener screenshot del workflow exitoso
- "Aquí está la evidencia de ejecuciones anteriores"

---

## 📸 Screenshots de Respaldo

Tener listos screenshots de:
- [ ] `docker-compose ps` mostrando 4 contenedores Up
- [ ] Frontend en navegador (localhost:4200)
- [ ] Backend API con datos (localhost:8080/api/media)
- [ ] Python service (localhost:5000)
- [ ] Docker Hub con repositorios
- [ ] GitHub Actions workflow exitoso
- [ ] Estructura del proyecto en VS Code

---

## 💡 Tips Finales

✅ **Practica la demo 3 veces**
- Una vez el día anterior
- Una vez 2 horas antes
- Una vez 30 minutos antes

✅ **Habla con confianza**
- Conoces tu proyecto
- Has probado que funciona
- Tienes plan B

✅ **Manejo del tiempo**
- No te extiendas en explicaciones técnicas profundas
- Enfócate en mostrar que funciona
- Deja tiempo para preguntas del profesor

✅ **Si algo no funciona**
- No entres en pánico
- Usa screenshots de respaldo
- Explica qué debería pasar

✅ **Responder preguntas**
- "¿Por qué Docker?" → Portabilidad, aislamiento, reproducibilidad
- "¿Por qué microservicios?" → Escalabilidad, mantenibilidad independiente
- "¿Qué hace el servicio Python?" → Sistema de recomendaciones basado en géneros y calificaciones

---

## 📝 Notas Adicionales

**Puntos fuertes a destacar:**
- Dockerfile multi-stage para optimización
- Health checks en servicios críticos
- Variables de entorno para configuración
- Volúmenes para persistencia de datos
- Network isolation entre servicios
- CI/CD completamente automatizado
- Imágenes públicas en Docker Hub
- Documentación completa (README + SETUP_GUIDE)

**Si el profesor pregunta sobre mejoras futuras:**
- Implementar Kubernetes para orquestación
- Agregar monitoreo con Prometheus/Grafana
- Implementar API Gateway
- Agregar autenticación JWT
- Implementar tests automatizados en el pipeline

---

## ✅ Post-Demo Checklist

Después de la presentación:
- [ ] Agradecer al profesor
- [ ] Responder preguntas adicionales
- [ ] Proporcionar link del repositorio
- [ ] Mencionar que las imágenes están en Docker Hub público

---

**¡Buena suerte! 🚀 Vas a hacer una excelente demo!**

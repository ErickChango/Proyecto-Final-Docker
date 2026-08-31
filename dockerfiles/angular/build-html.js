const fs = require('fs');
const path = require('path');

const html = `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>🐳 Docker Angular Demo</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 20px;
        }

        .container {
            background: white;
            border-radius: 20px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            padding: 50px;
            max-width: 800px;
            width: 100%;
            animation: fadeIn 0.8s ease;
        }

        @keyframes fadeIn {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .header {
            text-align: center;
            margin-bottom: 40px;
        }

        .logo {
            font-size: 80px;
            margin-bottom: 20px;
            animation: bounce 2s infinite;
        }

        @keyframes bounce {
            0%, 100% {
                transform: translateY(0);
            }
            50% {
                transform: translateY(-20px);
            }
        }

        h1 {
            font-size: 2.5rem;
            color: #667eea;
            margin-bottom: 10px;
        }

        .subtitle {
            font-size: 1.2rem;
            color: #666;
            margin-bottom: 30px;
        }

        .status {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            padding: 15px 30px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border-radius: 50px;
            font-size: 1.1rem;
            font-weight: bold;
            margin-bottom: 40px;
            animation: pulse 2s infinite;
        }

        @keyframes pulse {
            0%, 100% {
                box-shadow: 0 0 0 0 rgba(102, 126, 234, 0.7);
            }
            50% {
                box-shadow: 0 0 0 15px rgba(102, 126, 234, 0);
            }
        }

        .status-icon {
            font-size: 24px;
        }

        .features {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
            margin-bottom: 40px;
        }

        .feature-card {
            background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
            padding: 25px;
            border-radius: 15px;
            text-align: center;
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .feature-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 15px 30px rgba(0, 0, 0, 0.2);
        }

        .feature-icon {
            font-size: 50px;
            margin-bottom: 15px;
        }

        .feature-title {
            font-size: 1.2rem;
            color: #333;
            font-weight: bold;
            margin-bottom: 10px;
        }

        .feature-desc {
            font-size: 0.9rem;
            color: #666;
        }

        .tech-stack {
            background: #f8f9fa;
            padding: 30px;
            border-radius: 15px;
            margin-bottom: 30px;
        }

        .tech-stack h3 {
            color: #667eea;
            margin-bottom: 20px;
            text-align: center;
            font-size: 1.5rem;
        }

        .tech-list {
            display: flex;
            flex-wrap: wrap;
            gap: 15px;
            justify-content: center;
        }

        .tech-badge {
            background: white;
            padding: 10px 20px;
            border-radius: 25px;
            font-weight: bold;
            color: #667eea;
            border: 2px solid #667eea;
            transition: all 0.3s ease;
        }

        .tech-badge:hover {
            background: #667eea;
            color: white;
            transform: scale(1.1);
        }

        .footer {
            text-align: center;
            color: #999;
            font-size: 0.9rem;
            padding-top: 20px;
            border-top: 2px solid #eee;
        }

        .github-link {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            margin-top: 20px;
            padding: 15px 30px;
            background: #24292e;
            color: white;
            text-decoration: none;
            border-radius: 10px;
            font-weight: bold;
            transition: all 0.3s ease;
        }

        .github-link:hover {
            background: #667eea;
            transform: scale(1.05);
        }

        @media (max-width: 768px) {
            .container {
                padding: 30px 20px;
            }

            h1 {
                font-size: 2rem;
            }

            .features {
                grid-template-columns: 1fr;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <div class="logo">🐳</div>
            <h1>Docker + Angular</h1>
            <p class="subtitle">Dockerfile Multi-Etapa Funcionando</p>
        </div>

        <div class="status">
            <span class="status-icon">✅</span>
            <span>Contenedor Ejecutándose Correctamente</span>
        </div>

        <div class="features">
            <div class="feature-card">
                <div class="feature-icon">🚀</div>
                <div class="feature-title">Build Multi-Etapa</div>
                <div class="feature-desc">Node.js + Nginx Alpine</div>
            </div>

            <div class="feature-card">
                <div class="feature-icon">📦</div>
                <div class="feature-title">Optimizado</div>
                <div class="feature-desc">Solo 26-45 MB</div>
            </div>

            <div class="feature-card">
                <div class="feature-icon">⚡</div>
                <div class="feature-title">Alto Rendimiento</div>
                <div class="feature-desc">Nginx + Gzip</div>
            </div>

            <div class="feature-card">
                <div class="feature-icon">🔒</div>
                <div class="feature-title">Seguro</div>
                <div class="feature-desc">Alpine Linux</div>
            </div>
        </div>

        <div class="tech-stack">
            <h3>🛠️ Stack Tecnológico</h3>
            <div class="tech-list">
                <span class="tech-badge">Docker 🐳</span>
                <span class="tech-badge">Angular 🅰️</span>
                <span class="tech-badge">Nginx ⚙️</span>
                <span class="tech-badge">Alpine Linux 🏔️</span>
                <span class="tech-badge">Node.js 💚</span>
            </div>
        </div>

        <div style="text-align: center;">
            <a href="https://github.com/ErickChango/taller-1-contenedores" class="github-link" target="_blank">
                <span style="font-size: 24px;">⭐</span>
                Ver en GitHub
            </a>
        </div>

        <div class="footer">
            <p><strong>Taller 1:</strong> Dockerfiles de Tecnologías Full-Stack</p>
            <p>Angular • Spring Boot • PostgreSQL</p>
            <p style="margin-top: 10px; color: #667eea;">📚 Inteligencia de Negocios - 2026</p>
        </div>
    </div>
</body>
</html>`;

const distDir = path.join(__dirname, 'dist', 'angular-example');
fs.mkdirSync(distDir, { recursive: true });
fs.writeFileSync(path.join(distDir, 'index.html'), html);
console.log('✅ HTML build completo');

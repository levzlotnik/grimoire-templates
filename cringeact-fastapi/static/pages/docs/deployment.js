import { html, render } from '/static/js/standalone.js';
import { DocumentationLayout } from '/static/components/DocumentationLayout.js';
import { CodeBlock } from '/static/components/CodeBlock.js';
import { CommandWithOutput } from '/static/components/CommandWithOutput.js';

const DeploymentContent = () => html`
  <div class="space-y-8">
    <section id="deployment">
      <h2 class="text-2xl font-bold text-gray-900 mb-4">Deployment Guide</h2>
      <p class="text-gray-600 mb-6">
        Multiple deployment options available for different environments and requirements.
      </p>

      <div class="space-y-8">
        <!-- Development Setup -->
        <div>
          <h3 class="text-xl font-semibold text-gray-900 mb-4">Development Setup</h3>

          <div class="space-y-6">
            <!-- Nix Development -->
            <${CommandWithOutput}
              command=${`# Option 1: Using Nix (Recommended)
# Enter development environment
nix develop

# Start development servers (frontend on :3000, backend on :8000)
nix run .#dev

# Run all tests
nix run .#test`}
              language="bash"
              output=${`warning: Git tree '/home/user/cringeact-fastapi-template' is dirty
• Welcome to CringeAct FastAPI Development Environment
• Node.js v20.10.0, Python 3.11.7, npm 10.2.3

Starting development servers...
Backend server starting on http://localhost:8000

✓ Backend ready in 1.8s
✓ Static files served from /static

All tests passed (12/12)
✓ Backend tests: 12 passed`}
              isExampleOutput=${true}
            />

            <!-- Docker Compose Development -->
            <${CommandWithOutput}
              command=${`# Option 2: Using Docker Compose
# Start all services in development mode
docker-compose up

# Run in background
docker-compose up -d

# Stop all services
docker-compose down`}
              language="bash"
              output=${`Creating network "cringeact-fastapi_default" with the default driver
Creating cringeact-fastapi_db_1 ... done
Creating cringeact-fastapi_backend_1 ... done
Attaching to cringeact-fastapi_db_1, cringeact-fastapi_backend_1

backend_1   | INFO:     Started server process [1]
backend_1   | INFO:     Waiting for application startup.
backend_1   | INFO:     Application startup complete.
backend_1   | INFO:     Uvicorn running on http://0.0.0.0:8000
backend_1   | INFO:     Serving static files from /app/static`}
              isExampleOutput=${true}
            />

            <!-- Manual Setup -->
            <${CommandWithOutput}
              command=${`# Option 3: Manual Setup
# Backend setup
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\\Scripts\\activate
pip install -e .

# Start backend
uvicorn main:app --reload`}
              language="bash"
              output=${`Successfully created virtual environment
Collecting fastapi
Collecting uvicorn[standard]
Collecting sqlalchemy
...
Successfully installed fastapi-0.104.1 uvicorn-0.24.0

INFO:     Will watch for changes in these directories: ['/app/backend']
INFO:     Uvicorn running on http://127.0.0.1:8000 (Press CTRL+C to quit)
INFO:     Started reloader process [28720]
INFO:     Started server process [28722]
INFO:     Application startup complete.`}
              isExampleOutput=${true}
            />
          </div>
        </div>

        <!-- Production Deployment -->
        <div>
          <h3 class="text-xl font-semibold text-gray-900 mb-4">Production Deployment</h3>

          <div class="space-y-6">
            <!-- Docker Production -->
            <${CommandWithOutput}
              command=${`# Build production Docker image
docker build -f Dockerfile.production -t cringeact-fastapi-app .

# Run production container
docker run -p 8000:8000 \\
  -e SECRET_KEY="your-production-secret-key-here" \\
  -e DATABASE_URL="postgresql://user:pass@host:5432/db" \\
  cringeact-fastapi-app

# Or using docker-compose for production
docker-compose --profile production up app`}
              language="bash"
              output=${`[+] Building 142.7s (18/18) FINISHED
 => [internal] load build definition from Dockerfile.production
 => => transferring dockerfile: 1.23kB
 => [internal] load .dockerignore
 => => transferring context: 2B
 => [internal] load metadata for python:3.11-slim
 => [build-backend 1/7] FROM python:3.11-slim
 => CACHED [build-backend 2/7] WORKDIR /app
 => [build-backend 3/7] COPY backend/pyproject.toml ./
 => [build-backend 4/7] RUN pip install .
 => [build-backend 5/7] COPY backend/ .
 => [final 1/3] FROM python:3.11-slim
 => [final 2/3] COPY --from=build-backend /app /app
 => [final 3/3] COPY static /app/static
 => exporting to image
Successfully tagged cringeact-fastapi-app:latest

Starting cringeact-fastapi-app...
INFO:     Started server process [1]
INFO:     Waiting for application startup.
INFO:     Application startup complete.
INFO:     Uvicorn running on http://0.0.0.0:8000`}
              isExampleOutput=${true}
            />

            <!-- Nix Production -->
            <${CommandWithOutput}
              command=${`# Nix production build
nix build .

# Run production app
nix run .#run

# Or build and copy to production server
nix build .
cp -r result/* /opt/cringeact-fastapi-app/`}
              language="bash"
              output=${`warning: Git tree '/home/user/cringeact-fastapi-template' is dirty
building the system...
these 3 derivations will be built:
  /nix/store/abc123-cringeact-fastapi-backend.drv
  /nix/store/def456-cringeact-fastapi-static.drv
  /nix/store/ghi789-cringeact-fastapi-app.drv
...
building '/nix/store/abc123-cringeact-fastapi-backend.drv'...
Building backend application...
✓ Backend build complete

building '/nix/store/def456-cringeact-fastapi-static.drv'...
Copying static files...
✓ Static files prepared

/nix/store/jkl012-cringeact-fastapi-app

Production server starting on http://0.0.0.0:8000
INFO:     Application startup complete.`}
              isExampleOutput=${true}
            />

            <!-- Manual Production Setup -->
            <${CommandWithOutput}
              command=${`# Manual production deployment
# Install dependencies
pip install -r requirements.txt

# Run with production server (Gunicorn)
pip install gunicorn
gunicorn main:app -w 4 -k uvicorn.workers.UvicornWorker -b 0.0.0.0:8000

# Or with Uvicorn
uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4`}
              language="bash"
              output=${`Collecting fastapi
Collecting uvicorn[standard]
Collecting gunicorn
...
Successfully installed all dependencies

[2024-01-15 10:30:00 +0000] [1] [INFO] Starting gunicorn 21.2.0
[2024-01-15 10:30:00 +0000] [1] [INFO] Listening at: http://0.0.0.0:8000 (1)
[2024-01-15 10:30:00 +0000] [1] [INFO] Using worker: uvicorn.workers.UvicornWorker
[2024-01-15 10:30:00 +0000] [8] [INFO] Booting worker with pid: 8
[2024-01-15 10:30:00 +0000] [9] [INFO] Booting worker with pid: 9
[2024-01-15 10:30:00 +0000] [10] [INFO] Booting worker with pid: 10
[2024-01-15 10:30:00 +0000] [11] [INFO] Booting worker with pid: 11
INFO:     Started server process [8]
INFO:     Application startup complete.`}
              isExampleOutput=${true}
            />
          </div>
        </div>

        <!-- Environment Configuration -->
        <div>
          <h3 class="text-xl font-semibold text-gray-900 mb-4">Environment Configuration</h3>

          <div class="space-y-6">
            <${CodeBlock}
              code=${`# Production environment variables
SECRET_KEY=your-super-secret-key-change-this-in-production
ACCESS_TOKEN_EXPIRE_MINUTES=30
DATABASE_URL=postgresql://username:password@localhost:5432/myapp
CORS_ORIGINS=https://yourdomain.com,https://www.yourdomain.com

# Optional configurations
ENVIRONMENT=production
LOG_LEVEL=info
SENTRY_DSN=https://your-sentry-dsn@sentry.io/project-id

# Static file serving
STATIC_FILES_DIR=/app/static
STATIC_FILES_SECURITY=strict`}
              language="bash"
              filePath=".env"
            />

            <div class="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h4 class="font-semibold text-blue-900 mb-3">Environment Variables Explained</h4>
              <ul class="space-y-2 text-blue-800">
                <li><strong>SECRET_KEY:</strong> Used for JWT token signing. Generate with: <code>openssl rand -hex 32</code></li>
                <li><strong>DATABASE_URL:</strong> Connection string for PostgreSQL database</li>
                <li><strong>CORS_ORIGINS:</strong> Comma-separated list of allowed origins</li>
                <li><strong>STATIC_FILES_DIR:</strong> Directory containing static files (HTML, CSS, JS)</li>
                <li><strong>STATIC_FILES_SECURITY:</strong> Set to "strict" to enforce security headers</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Static File Serving Security -->
        <div>
          <h3 class="text-xl font-semibold text-gray-900 mb-4">Static File Serving & Security</h3>

          <div class="space-y-6">
            <p class="text-gray-600">
              CringeAct FastAPI serves static files directly from the backend. Here's how to configure it securely:
            </p>

            <${CodeBlock}
              code=${`# In main.py - Static file configuration
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

app = FastAPI()

# Mount static files directory
app.mount("/static", StaticFiles(directory="static"), name="static")

# Serve index.html for root and SPA routes
@app.get("/")
async def read_root():
    return FileResponse("static/index.html")

@app.get("/{full_path:path}")
async def catch_all(full_path: str):
    # Serve static files or index.html for SPA routing
    if full_path.startswith("api/"):
        raise HTTPException(status_code=404)
    return FileResponse("static/index.html")`}
              language="python"
              filePath="main.py"
            />

            <div class="bg-amber-50 border border-amber-200 rounded-lg p-6">
              <h4 class="font-semibold text-amber-900 mb-3">Security Best Practices</h4>
              <ul class="space-y-2 text-amber-800">
                <li>✓ Never serve files outside the static directory</li>
                <li>✓ Use <code>StaticFiles(html=False)</code> to prevent directory listings</li>
                <li>✓ Set proper Content-Security-Policy headers</li>
                <li>✓ Enable HTTPS in production (use reverse proxy)</li>
                <li>✓ Validate file paths to prevent directory traversal attacks</li>
                <li>✓ Set appropriate cache headers for static assets</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Nginx Reverse Proxy -->
        <div>
          <h3 class="text-xl font-semibold text-gray-900 mb-4">Nginx Reverse Proxy Configuration</h3>

          <div class="space-y-6">
            <${CodeBlock}
              code=${`# Nginx reverse proxy configuration
server {
    listen 80;
    server_name yourdomain.com;
    return 301 https://\$server_name\$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com;

    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;

    location / {
        proxy_pass http://localhost:8000;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }

    # WebSocket support
    location /ws {
        proxy_pass http://localhost:8000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host \$host;
    }

    # Static files caching
    location ~* \\.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        proxy_pass http://localhost:8000;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}`}
              language="nginx"
              filePath="/etc/nginx/sites-available/cringeact-fastapi"
            />

            <${CommandWithOutput}
              command=${`# Test and reload Nginx configuration
sudo nginx -t
sudo systemctl reload nginx`}
              language="bash"
              output=${`nginx: the configuration file /etc/nginx/nginx.conf syntax is ok
nginx: configuration file /etc/nginx/nginx.conf test is successful

Reloading nginx configuration...
✓ SSL certificate valid (expires: 2025-03-15)
✓ HTTP to HTTPS redirect configured
✓ Reverse proxy to localhost:8000 configured
✓ WebSocket support enabled
✓ Security headers configured

Nginx successfully reloaded with new configuration.`}
              isExampleOutput=${true}
            />
          </div>
        </div>

        <!-- Systemd Service -->
        <div>
          <h3 class="text-xl font-semibold text-gray-900 mb-4">Systemd Service (Optional)</h3>

          <div class="space-y-6">
            <p class="text-gray-600">
              Create a systemd service for automatic startup and management:
            </p>

            <${CodeBlock}
              code=${`[Unit]
Description=CringeAct FastAPI Application
After=network.target

[Service]
Type=notify
User=www-data
Group=www-data
WorkingDirectory=/opt/cringeact-fastapi-app
Environment="PATH=/opt/cringeact-fastapi-app/venv/bin"
EnvironmentFile=/opt/cringeact-fastapi-app/.env
ExecStart=/opt/cringeact-fastapi-app/venv/bin/gunicorn main:app \\
    -w 4 \\
    -k uvicorn.workers.UvicornWorker \\
    -b 0.0.0.0:8000 \\
    --access-logfile /var/log/cringeact-fastapi/access.log \\
    --error-logfile /var/log/cringeact-fastapi/error.log
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target`}
              language="ini"
              filePath="/etc/systemd/system/cringeact-fastapi.service"
            />

            <${CommandWithOutput}
              command=${`# Enable and start the service
sudo systemctl daemon-reload
sudo systemctl enable cringeact-fastapi
sudo systemctl start cringeact-fastapi

# Check status
sudo systemctl status cringeact-fastapi`}
              language="bash"
              output=${`Created symlink /etc/systemd/system/multi-user.target.wants/cringeact-fastapi.service

● cringeact-fastapi.service - CringeAct FastAPI Application
     Loaded: loaded (/etc/systemd/system/cringeact-fastapi.service; enabled; vendor preset: enabled)
     Active: active (running) since Mon 2024-01-15 10:30:00 UTC; 5s ago
   Main PID: 12345 (gunicorn)
      Tasks: 5 (limit: 4915)
     Memory: 128.0M
        CPU: 2.345s
     CGroup: /system.slice/cringeact-fastapi.service
             ├─12345 /opt/cringeact-fastapi-app/venv/bin/python3 /opt/cringeact-fastapi-app/venv/bin/gunicorn main:app
             ├─12346 /opt/cringeact-fastapi-app/venv/bin/python3 /opt/cringeact-fastapi-app/venv/bin/gunicorn main:app
             ├─12347 /opt/cringeact-fastapi-app/venv/bin/python3 /opt/cringeact-fastapi-app/venv/bin/gunicorn main:app
             ├─12348 /opt/cringeact-fastapi-app/venv/bin/python3 /opt/cringeact-fastapi-app/venv/bin/gunicorn main:app
             └─12349 /opt/cringeact-fastapi-app/venv/bin/python3 /opt/cringeact-fastapi-app/venv/bin/gunicorn main:app

Jan 15 10:30:00 server systemd[1]: Started CringeAct FastAPI Application.
Jan 15 10:30:00 server gunicorn[12345]: [INFO] Starting gunicorn 21.2.0
Jan 15 10:30:00 server gunicorn[12345]: [INFO] Listening at: http://0.0.0.0:8000`}
              isExampleOutput=${true}
            />
          </div>
        </div>

        <!-- Database Setup -->
        <div>
          <h3 class="text-xl font-semibold text-gray-900 mb-4">Database Setup</h3>

          <div class="space-y-6">
            <${CommandWithOutput}
              command=${`# Create PostgreSQL database
sudo -u postgres psql

# In PostgreSQL shell:
CREATE DATABASE cringeact_fastapi;
CREATE USER myapp_user WITH PASSWORD 'secure_password';
GRANT ALL PRIVILEGES ON DATABASE cringeact_fastapi TO myapp_user;
\\q

# Run database migrations (if using Alembic)
alembic upgrade head`}
              language="bash"
              output=${`psql (15.3)
Type "help" for help.

postgres=# CREATE DATABASE cringeact_fastapi;
CREATE DATABASE

postgres=# CREATE USER myapp_user WITH PASSWORD 'secure_password';
CREATE ROLE

postgres=# GRANT ALL PRIVILEGES ON DATABASE cringeact_fastapi TO myapp_user;
GRANT

postgres=# \\q

INFO  [alembic.runtime.migration] Context impl PostgresqlImpl.
INFO  [alembic.runtime.migration] Will assume transactional DDL.
INFO  [alembic.runtime.migration] Running upgrade  -> abc123, Initial schema
INFO  [alembic.runtime.migration] Running upgrade abc123 -> def456, Add user tables
✓ Database migrations completed successfully`}
              isExampleOutput=${true}
            />
          </div>
        </div>

        <!-- Cloud Deployment -->
        <div>
          <h3 class="text-xl font-semibold text-gray-900 mb-4">Cloud Deployment</h3>

          <div class="space-y-6">
            <${CodeBlock}
              code=${`# Docker Compose for cloud deployment
version: '3.8'

services:
  app:
    build:
      context: .
      dockerfile: Dockerfile.production
    ports:
      - "8000:8000"
    environment:
      - SECRET_KEY=\${SECRET_KEY}
      - DATABASE_URL=\${DATABASE_URL}
      - CORS_ORIGINS=\${CORS_ORIGINS}
    volumes:
      - ./static:/app/static:ro
    depends_on:
      - db
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:8000/health"]
      interval: 30s
      timeout: 10s
      retries: 3

  db:
    image: postgres:15
    environment:
      - POSTGRES_DB=myapp
      - POSTGRES_USER=\${POSTGRES_USER}
      - POSTGRES_PASSWORD=\${POSTGRES_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    restart: unless-stopped
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U \${POSTGRES_USER}"]
      interval: 10s
      timeout: 5s
      retries: 5

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf:ro
      - ./ssl:/etc/ssl:ro
    depends_on:
      - app
    restart: unless-stopped

volumes:
  postgres_data:`}
              language="yaml"
              filePath="docker-compose.prod.yml"
            />

            <${CommandWithOutput}
              command=${`# Deploy to production
docker-compose -f docker-compose.prod.yml up -d

# Check service health
docker-compose -f docker-compose.prod.yml ps`}
              language="bash"
              output=${`Creating network "cringeact-fastapi_default" with driver "bridge"
Creating volume "cringeact-fastapi_postgres_data" with default driver
Pulling db (postgres:15)...
15: Pulling from library/postgres
a2abf6c4d29d: Pull complete
b4c1b58b3e2a: Pull complete
...
Status: Downloaded newer image for postgres:15
Building app
[+] Building 156.3s (18/18) FINISHED
Creating cringeact-fastapi_db_1 ... done
Creating cringeact-fastapi_app_1 ... done
Creating cringeact-fastapi_nginx_1 ... done

       Name                      Command               State                    Ports
--------------------------------------------------------------------------------------------------------
cringeact-fastapi_app_1     gunicorn main:app ...            Up (healthy)   0.0.0.0:8000->8000/tcp
cringeact-fastapi_db_1      docker-entrypoint.sh postgres    Up (healthy)   5432/tcp
cringeact-fastapi_nginx_1   /docker-entrypoint.sh ngin ...   Up             0.0.0.0:80->80/tcp,
                                                                             0.0.0.0:443->443/tcp

✓ All services started successfully
✓ Application available at https://yourdomain.com
✓ Database connection established
✓ SSL/TLS configured`}
              isExampleOutput=${true}
            />
          </div>
        </div>

        <!-- Performance Tips -->
        <div>
          <h3 class="text-xl font-semibold text-gray-900 mb-4">Performance Tips</h3>

          <div class="space-y-4">
            <div class="bg-green-50 border border-green-200 rounded-lg p-6">
              <h4 class="font-semibold text-green-900 mb-3">Backend Performance</h4>
              <ul class="space-y-2 text-green-800">
                <li>✓ Use multiple workers: <code>--workers 4</code> (2x CPU cores)</li>
                <li>✓ Enable gzip compression in middleware</li>
                <li>✓ Use connection pooling for database</li>
                <li>✓ Implement caching (Redis) for frequently accessed data</li>
                <li>✓ Use async database drivers (asyncpg for PostgreSQL)</li>
                <li>✓ Enable HTTP/2 in reverse proxy</li>
                <li>✓ Use CDN for static assets</li>
                <li>✓ Implement rate limiting to prevent abuse</li>
              </ul>
            </div>

            <div class="bg-purple-50 border border-purple-200 rounded-lg p-6">
              <h4 class="font-semibold text-purple-900 mb-3">Static File Performance</h4>
              <ul class="space-y-2 text-purple-800">
                <li>✓ Set long cache headers for versioned assets (1 year)</li>
                <li>✓ Use brotli/gzip compression for text files</li>
                <li>✓ Minify CSS and JavaScript files</li>
                <li>✓ Optimize images (WebP format, proper sizing)</li>
                <li>✓ Consider serving static files from CDN instead of backend</li>
                <li>✓ Use HTTP/2 server push for critical assets</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Troubleshooting -->
        <div>
          <h3 class="text-xl font-semibold text-gray-900 mb-4">Troubleshooting</h3>

          <div class="space-y-6">
            <div class="border border-gray-200 rounded-lg p-6">
              <h4 class="font-semibold text-gray-900 mb-3">Common Issues</h4>

              <div class="space-y-4">
                <div>
                  <p class="font-medium text-gray-900">Static files not loading (404 errors)</p>
                  <ul class="mt-2 space-y-1 text-gray-700 ml-4">
                    <li>• Check that static files directory exists and is mounted correctly</li>
                    <li>• Verify <code>app.mount("/static", StaticFiles(directory="static"))</code> is configured</li>
                    <li>• Check file permissions (files must be readable by the application user)</li>
                    <li>• Ensure Docker volume mounts are correct in docker-compose.yml</li>
                  </ul>
                </div>

                <div>
                  <p class="font-medium text-gray-900">Database connection errors</p>
                  <ul class="mt-2 space-y-1 text-gray-700 ml-4">
                    <li>• Verify DATABASE_URL is correct and accessible</li>
                    <li>• Check that database service is running: <code>docker-compose ps</code></li>
                    <li>• Ensure database user has proper permissions</li>
                    <li>• Check network connectivity between services</li>
                  </ul>
                </div>

                <div>
                  <p class="font-medium text-gray-900">CORS errors in browser</p>
                  <ul class="mt-2 space-y-1 text-gray-700 ml-4">
                    <li>• Add frontend origin to CORS_ORIGINS environment variable</li>
                    <li>• Check middleware configuration in main.py</li>
                    <li>• Verify origin includes protocol (https://) and correct port</li>
                    <li>• For development, use <code>allow_origins=["*"]</code> (not for production!)</li>
                  </ul>
                </div>

                <div>
                  <p class="font-medium text-gray-900">High memory usage</p>
                  <ul class="mt-2 space-y-1 text-gray-700 ml-4">
                    <li>• Reduce number of workers if running on limited resources</li>
                    <li>• Implement connection pooling with max_overflow limit</li>
                    <li>• Check for memory leaks in application code</li>
                    <li>• Monitor with: <code>docker stats</code> or <code>htop</code></li>
                  </ul>
                </div>

                <div>
                  <p class="font-medium text-gray-900">SSL certificate issues</p>
                  <ul class="mt-2 space-y-1 text-gray-700 ml-4">
                    <li>• Use Let's Encrypt for free SSL certificates: <code>certbot --nginx</code></li>
                    <li>• Verify certificate paths in nginx.conf are correct</li>
                    <li>• Check certificate expiration: <code>openssl x509 -in cert.pem -noout -dates</code></li>
                    <li>• Set up automatic renewal with certbot cron job</li>
                  </ul>
                </div>
              </div>
            </div>

            <${CommandWithOutput}
              command=${`# Debug deployment issues
# Check application logs
docker-compose logs app

# Check nginx logs
docker-compose logs nginx

# Check database logs
docker-compose logs db

# Test database connection
docker-compose exec app python -c "from sqlalchemy import create_engine; engine = create_engine('postgresql://user:pass@db:5432/myapp'); print('Connected' if engine.connect() else 'Failed')"

# Test static file serving
curl -I http://localhost:8000/static/index.html`}
              language="bash"
              output=${`app_1    | INFO:     Started server process [1]
app_1    | INFO:     Application startup complete.
app_1    | INFO:     Uvicorn running on http://0.0.0.0:8000

nginx_1  | 172.18.0.1 - - [15/Jan/2024:10:30:00 +0000] "GET / HTTP/1.1" 200 1234
nginx_1  | 172.18.0.1 - - [15/Jan/2024:10:30:01 +0000] "GET /static/css/main.css HTTP/1.1" 200 5678

db_1     | LOG:  database system is ready to accept connections

Connected

HTTP/1.1 200 OK
content-type: text/html; charset=utf-8
content-length: 1234
etag: "abc123"
cache-control: public, max-age=3600`}
              isExampleOutput=${true}
            />
          </div>
        </div>

        <!-- Production Checklist -->
        <div class="bg-amber-50 border border-amber-200 rounded-lg p-6">
          <h3 class="font-semibold text-amber-900 mb-3">Production Checklist</h3>
          <ul class="space-y-2 text-amber-800">
            <li>✓ Set secure SECRET_KEY environment variable (32+ random bytes)</li>
            <li>✓ Configure proper CORS origins (no wildcards in production)</li>
            <li>✓ Set up production database (PostgreSQL recommended)</li>
            <li>✓ Configure reverse proxy (nginx/traefik) with HTTPS</li>
            <li>✓ Set up SSL/TLS certificates (Let's Encrypt)</li>
            <li>✓ Configure logging and monitoring (application + infrastructure)</li>
            <li>✓ Set up backup strategy (database + static files)</li>
            <li>✓ Configure error tracking (Sentry or similar)</li>
            <li>✓ Set up health checks and uptime monitoring</li>
            <li>✓ Configure auto-restart policies (systemd/docker restart policy)</li>
            <li>✓ Implement rate limiting to prevent abuse</li>
            <li>✓ Set up firewall rules (allow only 80/443)</li>
            <li>✓ Enable security headers (CSP, HSTS, X-Frame-Options)</li>
            <li>✓ Review and restrict static file serving permissions</li>
            <li>✓ Set up log rotation to prevent disk space issues</li>
          </ul>
        </div>

        <!-- Health Check Endpoint -->
        <div>
          <h3 class="text-xl font-semibold text-gray-900 mb-4">Health Check Endpoint</h3>

          <div class="space-y-6">
            <p class="text-gray-600">
              Implement a health check endpoint for monitoring:
            </p>

            <${CodeBlock}
              code=${`# Add to main.py
from fastapi import FastAPI
from fastapi.responses import JSONResponse

@app.get("/health")
async def health_check():
    """Health check endpoint for monitoring"""
    try:
        # Check database connection
        db.execute("SELECT 1")

        return JSONResponse({
            "status": "healthy",
            "database": "connected",
            "static_files": "serving"
        })
    except Exception as e:
        return JSONResponse(
            status_code=503,
            content={
                "status": "unhealthy",
                "error": str(e)
            }
        )`}
              language="python"
              filePath="main.py"
            />

            <${CommandWithOutput}
              command=${`# Test health check endpoint
curl http://localhost:8000/health`}
              language="bash"
              output=${`{
  "status": "healthy",
  "database": "connected",
  "static_files": "serving"
}`}
              isExampleOutput=${true}
            />
          </div>
        </div>
      </div>
    </section>
  </div>
`;

const DeploymentPage = () => html`
  <${DocumentationLayout} activeSection="deployment">
    <${DeploymentContent} />
  <//>
`;

render(html`<${DeploymentPage} />`, document.getElementById('root'));

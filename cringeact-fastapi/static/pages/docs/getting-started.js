import { Component } from '/cringeact/core.js';
import { Card, CommandWithOutput } from '/cringeact/index.js';

// ============================================
// GETTING STARTED COMPONENT
// ============================================

class GettingStarted extends Component {
  constructor($el, props, children = []) {
    super($el, props, children);
  }

  build() {
    return `
      <div class="min-h-screen">
        <!-- Navigation -->
        <nav class="bg-white shadow-sm">
          <div class="max-w-7xl mx-auto px-4 py-4">
            <div class="flex items-center justify-between">
              <h1 class="text-xl font-bold text-gray-900">Cringeact + FastAPI</h1>
              <div class="flex gap-4">
                <a href="/" class="text-gray-600 hover:text-gray-900">Home</a>
                <a href="/pages/dashboard/" class="text-gray-600 hover:text-gray-900">Dashboard</a>
                <a href="/pages/docs/" class="text-gray-600 hover:text-gray-900">Docs</a>
                <a href="/pages/showcase/" class="text-gray-600 hover:text-gray-900">Showcase</a>
              </div>
            </div>
          </div>
        </nav>

        <!-- Main Content -->
        <div class="max-w-7xl mx-auto px-4 py-8">
          <div class="space-y-8">
            <!-- Page Header -->
            <section>
              <h2 class="text-2xl font-bold text-gray-900 mb-4">Getting Started</h2>
              <p class="text-gray-600 mb-6">
                This guide will help you set up and run the React FastAPI template locally.
                Choose your preferred development environment from the options below.
              </p>

              <!-- Prerequisites Box -->
              <div class="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
                <h3 class="font-semibold text-blue-900 mb-2">Prerequisites</h3>
                <ul class="text-blue-800 text-sm space-y-1">
                  <li>• <strong>For Nix:</strong> Nix package manager with flakes enabled</li>
                  <li>• <strong>For Docker:</strong> Docker and Docker Compose</li>
                  <li>• <strong>For Manual:</strong> Node.js 18+, Python 3.11+, and npm/yarn</li>
                </ul>
              </div>

              <!-- Option 1: Nix (Recommended) -->
              <div class="mb-8">
                <h3 class="text-xl font-semibold text-gray-900 mb-4">Option 1: Using Nix (Recommended)</h3>
                <p class="text-gray-600 mb-4">
                  The fastest way to get started. Nix provides a completely reproducible development environment.
                </p>

                <div class="space-y-6">
                  <div class="nix-command-1"></div>
                  <div class="nix-command-2"></div>
                  <div class="nix-command-3"></div>
                </div>
              </div>

              <!-- Option 2: Docker -->
              <div class="mb-8">
                <h3 class="text-xl font-semibold text-gray-900 mb-4">Option 2: Using Docker</h3>
                <p class="text-gray-600 mb-4">
                  Great for containerized development and testing deployment configurations.
                </p>

                <div class="space-y-6">
                  <div class="docker-command-1"></div>
                  <div class="docker-command-2"></div>
                </div>
              </div>

              <!-- Option 3: Manual Setup -->
              <div class="mb-8">
                <h3 class="text-xl font-semibold text-gray-900 mb-4">Option 3: Manual Setup</h3>
                <p class="text-gray-600 mb-4">
                  For developers who prefer managing dependencies manually or need custom configurations.
                </p>

                <div class="space-y-6">
                  <div class="manual-command-1"></div>
                  <div class="manual-command-2"></div>
                  <div class="manual-command-3"></div>
                </div>
              </div>

              <!-- Next Steps Box -->
              <div class="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
                <h3 class="text-xl font-semibold text-green-900 mb-4">You're Ready!</h3>
                <p class="text-green-800 mb-4">
                  Your development environment is now running. Here's what you can access:
                </p>

                <div class="grid md:grid-cols-2 gap-4 mb-6">
                  <div class="bg-white border border-green-200 rounded p-4">
                    <h4 class="font-semibold text-green-900 mb-2">Frontend</h4>
                    <ul class="text-green-800 text-sm space-y-1">
                      <li>• <a href="http://localhost:3000" class="underline">http://localhost:3000</a></li>
                      <li>• Responsive React application</li>
                      <li>• Tailwind CSS styling</li>
                      <li>• Hot reload enabled</li>
                    </ul>
                  </div>

                  <div class="bg-white border border-green-200 rounded p-4">
                    <h4 class="font-semibold text-green-900 mb-2">Backend</h4>
                    <ul class="text-green-800 text-sm space-y-1">
                      <li>• <a href="http://localhost:8000" class="underline">http://localhost:8000</a></li>
                      <li>• <a href="http://localhost:8000/docs" class="underline">API Documentation</a></li>
                      <li>• Auto-reload on changes</li>
                      <li>• SQLite database</li>
                    </ul>
                  </div>
                </div>

                <div class="text-green-800">
                  <h4 class="font-semibold mb-2">Next Steps:</h4>
                  <ol class="list-decimal list-inside space-y-1 text-sm">
                    <li>Open <code class="bg-green-100 px-1 rounded">http://localhost:3000</code> to see the app</li>
                    <li>Visit <code class="bg-green-100 px-1 rounded">http://localhost:8000/docs</code> for API documentation</li>
                    <li>Try registering a new user account</li>
                    <li>Explore the code in <code class="bg-green-100 px-1 rounded">frontend/src/</code> and <code class="bg-green-100 px-1 rounded">backend/</code></li>
                    <li>Check out the other documentation tabs for API reference and examples</li>
                  </ol>
                </div>
              </div>

              <!-- Troubleshooting Box -->
              <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                <h3 class="text-lg font-semibold text-yellow-900 mb-3">Troubleshooting</h3>

                <div class="space-y-4 text-yellow-800">
                  <div>
                    <h4 class="font-medium mb-1">Port already in use (3000 or 8000)</h4>
                    <p class="text-sm">Kill existing processes: <code class="bg-yellow-100 px-1 rounded">lsof -ti:3000 | xargs kill -9</code></p>
                  </div>

                  <div>
                    <h4 class="font-medium mb-1">Database connection issues</h4>
                    <p class="text-sm">Delete <code class="bg-yellow-100 px-1 rounded">backend/app.db</code> to reset the database</p>
                  </div>

                  <div>
                    <h4 class="font-medium mb-1">Nix flakes not enabled</h4>
                    <p class="text-sm">Add to <code class="bg-yellow-100 px-1 rounded">~/.config/nix/nix.conf</code>: <code class="bg-yellow-100 px-1 rounded">experimental-features = nix-command flakes</code></p>
                  </div>

                  <div>
                    <h4 class="font-medium mb-1">Docker permission denied</h4>
                    <p class="text-sm">Add user to docker group: <code class="bg-yellow-100 px-1 rounded">sudo usermod -aG docker $USER</code> (requires logout/login)</p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    `;
  }

  onMount() {
    // Initialize Nix commands
    this.nixCommand1 = new CommandWithOutput(
      this.$el.find('.nix-command-1'),
      {
        command: `# Clone the repository
git clone <your-repo-url>
cd react-fastapi-template

# Enter the development environment
nix develop`,
        language: 'bash',
        output: `🎉 Welcome to React FastAPI Template Development Environment!

Available commands:
  - nix run .#dev     # Start development servers
  - nix run .#test    # Run all tests
  - nix run .#build   # Build for production
  - nix run .#check   # Run linting and type checking

Frontend: http://localhost:3000
Backend: http://localhost:8000
API Docs: http://localhost:8000/docs

Happy coding! 🚀`,
        isExampleOutput: true,
        success: true
      }
    );
    this.$el.find('.nix-command-1').html(this.nixCommand1.build());
    this.nixCommand1.onMount();

    this.nixCommand2 = new CommandWithOutput(
      this.$el.find('.nix-command-2'),
      {
        command: `# Start both frontend and backend development servers
nix run .#dev`,
        language: 'bash',
        output: `Starting React FastAPI Template development servers...

🚀 Backend starting on http://localhost:8000
🎨 Frontend starting on http://localhost:3000

Backend logs:
INFO:     Uvicorn running on http://localhost:8000 (Press CTRL+C to quit)
INFO:     Started reloader process [12345] using WatchFiles
INFO:     Started server process [12346]
INFO:     Waiting for application startup.
INFO:     Application startup complete.

Frontend logs:
  VITE v5.0.0  ready in 342 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help

✅ Both servers are running!`,
        isExampleOutput: true,
        success: true
      }
    );
    this.$el.find('.nix-command-2').html(this.nixCommand2.build());
    this.nixCommand2.onMount();

    this.nixCommand3 = new CommandWithOutput(
      this.$el.find('.nix-command-3'),
      {
        command: `# Run tests to verify everything works
nix run .#test`,
        language: 'bash',
        output: `Running React FastAPI Template test suite...

Backend tests:
================================== test session starts ==================================
platform linux -- Python 3.11.6, pytest-7.4.3, pluggy-1.3.0
rootdir: /home/user/react-fastapi-template
collected 12 items

tests/test_auth.py ....                                               [ 33%]
tests/test_tasks.py ....                                              [ 66%]
tests/test_websocket.py ....                                          [100%]

================================== 12 passed in 2.34s ==================================

Frontend tests:
 ✓ src/components/Button.test.tsx (2)
 ✓ src/stores/authStore.test.ts (3)

Test Files  2 passed (2)
     Tests  5 passed (5)
  Start at  14:32:15
  Duration  1.89s

✅ All tests passed!`,
        isExampleOutput: true,
        success: true
      }
    );
    this.$el.find('.nix-command-3').html(this.nixCommand3.build());
    this.nixCommand3.onMount();

    // Initialize Docker commands
    this.dockerCommand1 = new CommandWithOutput(
      this.$el.find('.docker-command-1'),
      {
        command: `# Clone and navigate to project
git clone <your-repo-url>
cd react-fastapi-template

# Start all services with docker-compose
docker-compose up`,
        language: 'bash',
        output: `[+] Running 3/3
 ✔ Network react-fastapi-template_default  Created
 ✔ Container react-fastapi-template-db-1       Started
 ✔ Container react-fastapi-template-backend-1  Started
 ✔ Container react-fastapi-template-frontend-1 Started

Attaching to react-fastapi-template-backend-1, react-fastapi-template-frontend-1
react-fastapi-template-backend-1   | INFO:     Uvicorn running on http://0.0.0.0:8000
react-fastapi-template-frontend-1  |
react-fastapi-template-frontend-1  |   VITE v5.0.0  ready in 1.2s
react-fastapi-template-frontend-1  |
react-fastapi-template-frontend-1  |   ➜  Local:   http://localhost:3000/
react-fastapi-template-frontend-1  |   ➜  Network: http://172.18.0.4:3000/

🌐 Frontend: http://localhost:3000
🚀 Backend: http://localhost:8000
📚 API Docs: http://localhost:8000/docs`,
        isExampleOutput: true,
        success: true
      }
    );
    this.$el.find('.docker-command-1').html(this.dockerCommand1.build());
    this.dockerCommand1.onMount();

    this.dockerCommand2 = new CommandWithOutput(
      this.$el.find('.docker-command-2'),
      {
        command: `# Run in background (detached mode)
docker-compose up -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down`,
        language: 'bash',
        output: `# Starting detached:
[+] Running 3/3
 ✔ Container react-fastapi-template-db-1       Started
 ✔ Container react-fastapi-template-backend-1  Started
 ✔ Container react-fastapi-template-frontend-1 Started

# Viewing logs:
react-fastapi-template-backend-1   | INFO:     Application startup complete.
react-fastapi-template-frontend-1  | ready in 1.2s

# Stopping services:
[+] Running 4/4
 ✔ Container react-fastapi-template-frontend-1 Removed
 ✔ Container react-fastapi-template-backend-1  Removed
 ✔ Container react-fastapi-template-db-1       Removed
 ✔ Network react-fastapi-template_default      Removed`,
        isExampleOutput: true,
        success: true
      }
    );
    this.$el.find('.docker-command-2').html(this.dockerCommand2.build());
    this.dockerCommand2.onMount();

    // Initialize Manual Setup commands
    this.manualCommand1 = new CommandWithOutput(
      this.$el.find('.manual-command-1'),
      {
        command: `# Clone the repository
git clone <your-repo-url>
cd react-fastapi-template

# Setup backend
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\\Scripts\\activate
pip install -e .`,
        language: 'bash',
        output: `Cloning into 'react-fastapi-template'...
remote: Counting objects: 145, done.
remote: Compressing objects: 100% (89/89), done.
remote: Total 145 (delta 45), reused 134 (delta 34)
Receiving objects: 100% (145/145), 1.2 MiB | 2.5 MiB/s, done.
Resolving deltas: 100% (45/45), done.

Creating virtual environment...
Installing dependencies...
Successfully installed fastapi-0.104.1 uvicorn-0.24.0 sqlalchemy-2.0.23
pydantic-2.5.0 python-multipart-0.0.6 passlib-1.7.4 python-jose-3.3.0
bcrypt-4.0.1 pytest-7.4.3 httpx-0.25.2

✅ Backend setup complete!`,
        isExampleOutput: true,
        success: true
      }
    );
    this.$el.find('.manual-command-1').html(this.manualCommand1.build());
    this.manualCommand1.onMount();

    this.manualCommand2 = new CommandWithOutput(
      this.$el.find('.manual-command-2'),
      {
        command: `# Setup frontend (in a new terminal)
cd frontend
npm install`,
        language: 'bash',
        output: `added 1247 packages, and audited 1248 packages in 15s

284 packages are looking for funding
  run \`npm fund\` for details

found 0 vulnerabilities

Dependencies installed:
- react: ^18.2.0
- typescript: ^5.0.2
- vite: ^5.0.0
- tailwindcss: ^3.3.0
- @types/react: ^18.2.15
- axios: ^1.6.0
- react-router-dom: ^6.8.0

✅ Frontend setup complete!`,
        isExampleOutput: true,
        success: true
      }
    );
    this.$el.find('.manual-command-2').html(this.manualCommand2.build());
    this.manualCommand2.onMount();

    this.manualCommand3 = new CommandWithOutput(
      this.$el.find('.manual-command-3'),
      {
        command: `# Start backend (from backend directory)
uvicorn main:app --reload --host 0.0.0.0 --port 8000

# In another terminal, start frontend (from frontend directory)
npm run dev`,
        language: 'bash',
        output: `Backend server:
INFO:     Will watch for changes in these directories: ['/path/to/backend']
INFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)
INFO:     Started reloader process [12345] using WatchFiles
INFO:     Started server process [12346]
INFO:     Waiting for application startup.
INFO:     Application startup complete.

Frontend server:
  VITE v5.0.0  ready in 423 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help

🎯 Ready! Open http://localhost:3000 to view the app`,
        isExampleOutput: true,
        success: true
      }
    );
    this.$el.find('.manual-command-3').html(this.manualCommand3.build());
    this.manualCommand3.onMount();
  }

  render() {
    // No dynamic state updates needed for this page
  }
}

// ============================================
// PAGE INITIALIZATION
// ============================================

$(document).ready(() => {
  const $app = $('#app');
  const gettingStarted = new GettingStarted($app, {}, []);
});

import { Component } from '/cringeact/core.js';
import { Tabs } from '/cringeact/components/navigation.js';
import { CodeBlock, CodeWithOutput, CommandWithOutput } from '/cringeact/components/code.js';

// ============================================
// DOCUMENTATION COMPONENT
// ============================================

class Documentation extends Component {
  constructor($el, props, children = []) {
    super($el, props, children);

    // Create tabs component
    this.tabs = new Tabs(this.$el.find('.doc-tabs'), {
      tabs: [
        { id: 'getting-started', name: 'Getting Started' },
        { id: 'api-reference', name: 'API Reference' },
        { id: 'code-examples', name: 'Code Examples' },
        { id: 'deployment', name: 'Deployment' }
      ],
      activeTab: this.getTabFromHash() || 'getting-started'
    });

    // Register tab change listener
    this.tabs.addClickListener((tabId) => {
      this.setState({ activeTab: tabId });
      window.location.hash = tabId;
    });

    // Content containers
    this.$contentArea = this.$el.find('.content-area');
  }

  getTabFromHash() {
    const hash = window.location.hash.replace('#', '');
    const validTabs = ['getting-started', 'api-reference', 'code-examples', 'deployment'];
    return validTabs.includes(hash) ? hash : null;
  }

  build() {
    return `
      <div class="min-h-screen bg-gray-50">
        <!-- Navigation -->
        <nav class="bg-white shadow-sm">
          <div class="max-w-7xl mx-auto px-4 py-4">
            <div class="flex items-center justify-between">
              <h1 class="text-xl font-bold text-gray-900">Cringeact Documentation</h1>
              <div class="flex gap-4">
                <a href="/" class="text-gray-600 hover:text-gray-900">Home</a>
                <a href="/pages/dashboard/" class="text-gray-600 hover:text-gray-900">Dashboard</a>
                <a href="/pages/docs/" class="text-blue-600 font-semibold">Docs</a>
                <a href="/pages/showcase/" class="text-gray-600 hover:text-gray-900">Showcase</a>
              </div>
            </div>
          </div>
        </nav>

        <!-- Main Content -->
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <!-- Header -->
          <div class="mb-8">
            <div class="flex items-center space-x-3 mb-4">
              <svg class="h-8 w-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              <h1 class="text-3xl font-bold text-gray-900">Documentation</h1>
            </div>
            <p class="text-gray-600 max-w-3xl">
              Complete guide to building full-stack applications with Cringeact, FastAPI, and modern development tools.
              Learn how to set up your development environment, use the API, and deploy to production.
            </p>
          </div>

          <!-- Tab Navigation -->
          <div class="mb-8">
            <div class="doc-tabs"></div>
          </div>

          <!-- Tab Content -->
          <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div class="content-area"></div>
          </div>
        </div>
      </div>
    `;
  }

  onMount() {
    // Listen to hash changes for tab navigation
    $(window).on('hashchange', () => {
      const tabId = this.getTabFromHash();
      if (tabId && tabId !== this.state.activeTab) {
        this.tabs.setState({ activeTab: tabId });
        this.setState({ activeTab: tabId });
      }
    });

    // Set initial active tab
    const initialTab = this.getTabFromHash() || 'getting-started';
    this.setState({ activeTab: initialTab });
  }

  render() {
    const activeTab = this.state.activeTab || 'getting-started';

    // Render appropriate content based on active tab
    switch (activeTab) {
      case 'getting-started':
        this.$contentArea.html(this.renderGettingStarted());
        break;
      case 'api-reference':
        this.$contentArea.html(this.renderApiReference());
        break;
      case 'code-examples':
        this.$contentArea.html(this.renderCodeExamples());
        break;
      case 'deployment':
        this.$contentArea.html(this.renderDeployment());
        break;
      default:
        this.$contentArea.html(this.renderGettingStarted());
    }

    // Initialize code components after render
    this.initializeCodeComponents();
  }

  initializeCodeComponents() {
    // Initialize all CommandWithOutput components
    this.$el.find('.command-block').each((index, el) => {
      const $el = $(el);
      const data = $el.data();
      const component = new CommandWithOutput($el, {
        command: data.command,
        language: data.language || 'bash',
        output: data.output || '',
        isExampleOutput: data.isExample || false,
        success: data.success !== false
      });
      $el.html(component.build());
      component.onMount();
    });

    // Initialize all CodeWithOutput components
    this.$el.find('.code-block').each((index, el) => {
      const $el = $(el);
      const data = $el.data();
      const component = new CodeWithOutput($el, {
        code: data.code,
        language: data.language || 'javascript',
        filePath: data.filepath || '',
        output: data.output || '',
        isExampleOutput: data.isExample || false,
        success: data.success !== false,
        startLine: data.startline || 1
      });
      $el.html(component.build());
      component.onMount();
    });
  }

  renderGettingStarted() {
    return `
      <div class="space-y-8">
        <section>
          <h2 class="text-2xl font-bold text-gray-900 mb-4">Getting Started</h2>
          <p class="text-gray-600 mb-6">
            This guide will help you set up and run the Cringeact FastAPI template locally.
            Choose your preferred development environment from the options below.
          </p>

          <div class="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
            <h3 class="font-semibold text-blue-900 mb-2">📋 Prerequisites</h3>
            <ul class="text-blue-800 text-sm space-y-1">
              <li>• <strong>For Nix:</strong> Nix package manager with flakes enabled</li>
              <li>• <strong>For Docker:</strong> Docker and Docker Compose</li>
              <li>• <strong>For Manual:</strong> Node.js 18+, Python 3.11+, and npm/yarn</li>
            </ul>
          </div>

          <div class="space-y-8">
            <!-- Option 1: Nix -->
            <div>
              <h3 class="text-xl font-semibold text-gray-900 mb-4">Option 1: Using Nix (Recommended)</h3>
              <p class="text-gray-600 mb-4">
                The fastest way to get started. Nix provides a completely reproducible development environment.
              </p>

              <div class="space-y-6">
                <div class="command-block"
                  data-command="# Clone the repository\ngit clone <your-repo-url>\ncd cringeact-fastapi-template\n\n# Enter the development environment\nnix develop"
                  data-language="bash"
                  data-is-example="true"
                  data-output="🎉 Welcome to Cringeact FastAPI Template Development Environment!\n\nAvailable commands:\n  - nix run .#dev     # Start development servers\n  - nix run .#test    # Run all tests\n  - nix run .#build   # Build for production\n  - nix run .#check   # Run linting and type checking\n\nFrontend: http://localhost:3000\nBackend: http://localhost:8000\nAPI Docs: http://localhost:8000/docs\n\nHappy coding! 🚀"></div>

                <div class="command-block"
                  data-command="# Start both frontend and backend development servers\nnix run .#dev"
                  data-language="bash"
                  data-is-example="true"
                  data-output="Starting Cringeact FastAPI Template development servers...\n\n🚀 Backend starting on http://localhost:8000\n🎨 Frontend starting on http://localhost:3000\n\nBackend logs:\nINFO:     Uvicorn running on http://localhost:8000 (Press CTRL+C to quit)\nINFO:     Started reloader process [12345] using WatchFiles\nINFO:     Started server process [12346]\nINFO:     Waiting for application startup.\nINFO:     Application startup complete.\n\nFrontend logs:\n  Server running at http://localhost:3000/\n\n✅ Both servers are running!"></div>
              </div>
            </div>

            <!-- Option 2: Docker -->
            <div>
              <h3 class="text-xl font-semibold text-gray-900 mb-4">Option 2: Using Docker</h3>
              <p class="text-gray-600 mb-4">
                Great for containerized development and testing deployment configurations.
              </p>

              <div class="space-y-6">
                <div class="command-block"
                  data-command="# Clone and navigate to project\ngit clone <your-repo-url>\ncd cringeact-fastapi-template\n\n# Start all services with docker-compose\ndocker-compose up"
                  data-language="bash"
                  data-is-example="true"
                  data-output="[+] Running 3/3\n ✔ Network cringeact-fastapi-template_default  Created\n ✔ Container cringeact-fastapi-template-db-1       Started\n ✔ Container cringeact-fastapi-template-backend-1  Started\n ✔ Container cringeact-fastapi-template-frontend-1 Started\n\nAttaching to cringeact-fastapi-template-backend-1, cringeact-fastapi-template-frontend-1\ncringeact-fastapi-template-backend-1   | INFO:     Uvicorn running on http://0.0.0.0:8000\ncringeact-fastapi-template-frontend-1  | Server running at http://localhost:3000/\n\n🌐 Frontend: http://localhost:3000\n🚀 Backend: http://localhost:8000\n📚 API Docs: http://localhost:8000/docs"></div>
              </div>
            </div>

            <!-- Option 3: Manual -->
            <div>
              <h3 class="text-xl font-semibold text-gray-900 mb-4">Option 3: Manual Setup</h3>
              <p class="text-gray-600 mb-4">
                For developers who prefer managing dependencies manually or need custom configurations.
              </p>

              <div class="space-y-6">
                <div class="command-block"
                  data-command="# Clone the repository\ngit clone <your-repo-url>\ncd cringeact-fastapi-template\n\n# Setup backend\ncd backend\npython -m venv venv\nsource venv/bin/activate  # On Windows: venv\\Scripts\\activate\npip install -e ."
                  data-language="bash"
                  data-is-example="true"
                  data-output="Cloning into 'cringeact-fastapi-template'...\nremote: Counting objects: 145, done.\nremote: Total 145 (delta 45), reused 134 (delta 34)\nReceiving objects: 100% (145/145), done.\n\nCreating virtual environment...\nInstalling dependencies...\nSuccessfully installed fastapi-0.104.1 uvicorn-0.24.0\n\n✅ Backend setup complete!"></div>

                <div class="command-block"
                  data-command="# Start backend (from backend directory)\nuvicorn main:app --reload --host 0.0.0.0 --port 8000\n\n# In another terminal, start frontend (from static directory)\npython -m http.server 3000"
                  data-language="bash"
                  data-is-example="true"
                  data-output="Backend server:\nINFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)\nINFO:     Started reloader process [12345]\nINFO:     Application startup complete.\n\nFrontend server:\nServing HTTP on 0.0.0.0 port 3000 (http://0.0.0.0:3000/) ...\n\n🎯 Ready! Open http://localhost:3000 to view the app"></div>
              </div>
            </div>

            <!-- Next Steps -->
            <div class="bg-green-50 border border-green-200 rounded-lg p-6">
              <h3 class="text-xl font-semibold text-green-900 mb-4">🎉 You're Ready!</h3>
              <p class="text-green-800 mb-4">
                Your development environment is now running. Here's what you can access:
              </p>

              <div class="grid md:grid-cols-2 gap-4 mb-6">
                <div class="bg-white border border-green-200 rounded p-4">
                  <h4 class="font-semibold text-green-900 mb-2">Frontend</h4>
                  <ul class="text-green-800 text-sm space-y-1">
                    <li>🌐 <a href="http://localhost:3000" class="underline">http://localhost:3000</a></li>
                    <li>📱 Vanilla JavaScript with jQuery</li>
                    <li>🎨 Tailwind CSS styling</li>
                    <li>⚡ Component-based architecture</li>
                  </ul>
                </div>

                <div class="bg-white border border-green-200 rounded p-4">
                  <h4 class="font-semibold text-green-900 mb-2">Backend</h4>
                  <ul class="text-green-800 text-sm space-y-1">
                    <li>🚀 <a href="http://localhost:8000" class="underline">http://localhost:8000</a></li>
                    <li>📚 <a href="http://localhost:8000/docs" class="underline">API Documentation</a></li>
                    <li>🔄 Auto-reload on changes</li>
                    <li>🗄️ SQLite database</li>
                  </ul>
                </div>
              </div>

              <div class="text-green-800">
                <h4 class="font-semibold mb-2">Next Steps:</h4>
                <ol class="list-decimal list-inside space-y-1 text-sm">
                  <li>Open <code class="bg-green-100 px-1 rounded">http://localhost:3000</code> to see the app</li>
                  <li>Visit <code class="bg-green-100 px-1 rounded">http://localhost:8000/docs</code> for API documentation</li>
                  <li>Explore the code in <code class="bg-green-100 px-1 rounded">static/</code> and <code class="bg-green-100 px-1 rounded">backend/</code></li>
                  <li>Check out the other documentation tabs for code examples and deployment</li>
                </ol>
              </div>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  renderApiReference() {
    return `
      <div class="space-y-8">
        <section>
          <h2 class="text-2xl font-bold text-gray-900 mb-4">API Reference</h2>
          <p class="text-gray-600 mb-6">
            Complete reference for the Cringeact component library and FastAPI backend endpoints.
          </p>

          <!-- Cringeact Components -->
          <div class="mb-8">
            <h3 class="text-xl font-semibold text-gray-900 mb-4">Cringeact Component Library</h3>

            <div class="space-y-6">
              <!-- Core Component -->
              <div class="border border-gray-200 rounded-lg p-6">
                <h4 class="text-lg font-semibold text-gray-900 mb-3">Core Component</h4>
                <div class="space-y-4">
                  <div>
                    <code class="bg-gray-100 px-2 py-1 rounded text-sm">Component</code>
                    <p class="text-gray-600 mt-2">Base class for all Cringeact components with state management and lifecycle methods.</p>
                    <ul class="list-disc list-inside text-sm text-gray-600 mt-2 ml-4">
                      <li><code>build()</code> - Define component template</li>
                      <li><code>render()</code> - Update DOM when state changes</li>
                      <li><code>onMount()</code> - Initialize after DOM insertion</li>
                      <li><code>setState(newState)</code> - Update component state</li>
                    </ul>
                  </div>
                </div>
              </div>

              <!-- Navigation Components -->
              <div class="border border-gray-200 rounded-lg p-6">
                <h4 class="text-lg font-semibold text-gray-900 mb-3">Navigation</h4>
                <div class="space-y-4">
                  <div>
                    <code class="bg-gray-100 px-2 py-1 rounded text-sm">Tabs</code>
                    <p class="text-gray-600 mt-2">Tab navigation component with active state management.</p>
                    <p class="text-sm text-gray-500 mt-1">Props: tabs[], activeTab, className</p>
                  </div>
                  <div>
                    <code class="bg-gray-100 px-2 py-1 rounded text-sm">Navigation</code>
                    <p class="text-gray-600 mt-2">Top navigation bar with active link highlighting.</p>
                    <p class="text-sm text-gray-500 mt-1">Props: items[], title, className</p>
                  </div>
                  <div>
                    <code class="bg-gray-100 px-2 py-1 rounded text-sm">Breadcrumb</code>
                    <p class="text-gray-600 mt-2">Breadcrumb navigation for hierarchical paths.</p>
                    <p class="text-sm text-gray-500 mt-1">Props: items[], className</p>
                  </div>
                </div>
              </div>

              <!-- Layout Components -->
              <div class="border border-gray-200 rounded-lg p-6">
                <h4 class="text-lg font-semibold text-gray-900 mb-3">Layout</h4>
                <div class="space-y-4">
                  <div>
                    <code class="bg-gray-100 px-2 py-1 rounded text-sm">Card</code>
                    <p class="text-gray-600 mt-2">Container with header, body, and footer sections.</p>
                    <p class="text-sm text-gray-500 mt-1">Props: title, className</p>
                  </div>
                  <div>
                    <code class="bg-gray-100 px-2 py-1 rounded text-sm">Container</code>
                    <p class="text-gray-600 mt-2">Max-width centered container for page content.</p>
                    <p class="text-sm text-gray-500 mt-1">Props: maxWidth, className</p>
                  </div>
                  <div>
                    <code class="bg-gray-100 px-2 py-1 rounded text-sm">Grid</code>
                    <p class="text-gray-600 mt-2">Responsive grid layout component.</p>
                    <p class="text-sm text-gray-500 mt-1">Props: cols, gap, className</p>
                  </div>
                  <div>
                    <code class="bg-gray-100 px-2 py-1 rounded text-sm">Stack</code>
                    <p class="text-gray-600 mt-2">Vertical/horizontal flex layout.</p>
                    <p class="text-sm text-gray-500 mt-1">Props: direction, gap, align, justify, className</p>
                  </div>
                </div>
              </div>

              <!-- Code Components -->
              <div class="border border-gray-200 rounded-lg p-6">
                <h4 class="text-lg font-semibold text-gray-900 mb-3">Code Display</h4>
                <div class="space-y-4">
                  <div>
                    <code class="bg-gray-100 px-2 py-1 rounded text-sm">CodeBlock</code>
                    <p class="text-gray-600 mt-2">Syntax-highlighted code display with copy functionality.</p>
                    <p class="text-sm text-gray-500 mt-1">Props: code, language, title, className</p>
                  </div>
                  <div>
                    <code class="bg-gray-100 px-2 py-1 rounded text-sm">CodeWithOutput</code>
                    <p class="text-gray-600 mt-2">Code with execution output section.</p>
                    <p class="text-sm text-gray-500 mt-1">Props: code, language, filePath, output, success, isExampleOutput</p>
                  </div>
                  <div>
                    <code class="bg-gray-100 px-2 py-1 rounded text-sm">CommandWithOutput</code>
                    <p class="text-gray-600 mt-2">Terminal-style command with output.</p>
                    <p class="text-sm text-gray-500 mt-1">Props: command, language, output, success, isExampleOutput</p>
                  </div>
                </div>
              </div>

              <!-- Chart Components -->
              <div class="border border-gray-200 rounded-lg p-6">
                <h4 class="text-lg font-semibold text-gray-900 mb-3">Charts</h4>
                <div class="space-y-4">
                  <div>
                    <code class="bg-gray-100 px-2 py-1 rounded text-sm">LineChart</code>
                    <p class="text-gray-600 mt-2">Line chart using Chart.js.</p>
                    <p class="text-sm text-gray-500 mt-1">Props: title, data, className</p>
                  </div>
                  <div>
                    <code class="bg-gray-100 px-2 py-1 rounded text-sm">BarChart</code>
                    <p class="text-gray-600 mt-2">Bar chart using Chart.js.</p>
                    <p class="text-sm text-gray-500 mt-1">Props: title, data, className</p>
                  </div>
                  <div>
                    <code class="bg-gray-100 px-2 py-1 rounded text-sm">PieChart</code>
                    <p class="text-gray-600 mt-2">Pie chart using Chart.js.</p>
                    <p class="text-sm text-gray-500 mt-1">Props: title, data, className</p>
                  </div>
                </div>
              </div>

              <!-- Data Components -->
              <div class="border border-gray-200 rounded-lg p-6">
                <h4 class="text-lg font-semibold text-gray-900 mb-3">Data Display</h4>
                <div class="space-y-4">
                  <div>
                    <code class="bg-gray-100 px-2 py-1 rounded text-sm">Table</code>
                    <p class="text-gray-600 mt-2">Data table with sorting and pagination.</p>
                    <p class="text-sm text-gray-500 mt-1">Props: columns[], data[], title, className</p>
                  </div>
                  <div>
                    <code class="bg-gray-100 px-2 py-1 rounded text-sm">StatCard</code>
                    <p class="text-gray-600 mt-2">Statistical card for displaying metrics.</p>
                    <p class="text-sm text-gray-500 mt-1">Props: title, value, icon, iconColor, className</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- FastAPI Endpoints -->
          <div>
            <h3 class="text-xl font-semibold text-gray-900 mb-4">FastAPI Backend Endpoints</h3>
            <p class="text-gray-600 mb-4">
              For complete API documentation with interactive testing, visit
              <a href="http://localhost:8000/docs" class="text-blue-600 underline">http://localhost:8000/docs</a>
              when your server is running.
            </p>

            <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 class="font-semibold text-blue-900 mb-2">🔗 API Documentation</h4>
              <p class="text-blue-800 text-sm">
                The FastAPI backend automatically generates interactive API documentation with Swagger UI and ReDoc.
                All endpoints, request/response schemas, and authentication requirements are documented there.
              </p>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  renderCodeExamples() {
    return `
      <div class="space-y-8">
        <section>
          <h2 class="text-2xl font-bold text-gray-900 mb-4">Code Examples</h2>
          <p class="text-gray-600 mb-6">
            Practical examples showing how to use Cringeact components and integrate with the FastAPI backend.
          </p>

          <div class="space-y-8">
            <!-- Basic Component Example -->
            <div>
              <h3 class="text-xl font-semibold text-gray-900 mb-4">Creating a Basic Component</h3>
              <div class="code-block"
                data-code="import { Component } from '/cringeact/core.js';\n\n// Define a custom component\nclass HelloWorld extends Component {\n  build() {\n    return \`\n      <div class=\"p-4 bg-blue-50 rounded-lg\">\n        <h2 class=\"text-xl font-bold text-blue-900\">\n          Hello, \${this.props.name || 'World'}!\n        </h2>\n        <p class=\"text-blue-700\">\n          Click count: \${this.state.count || 0}\n        </p>\n        <button \n          data-action=\"increment\"\n          class=\"mt-2 px-4 py-2 bg-blue-600 text-white rounded\"\n        >\n          Click Me\n        </button>\n      </div>\n    \`;\n  }\n\n  onMount() {\n    // Bind click handler\n    this.$el.on('click', '[data-action=\"increment\"]', () => {\n      const count = (this.state.count || 0) + 1;\n      this.setState({ count });\n    });\n  }\n\n  render() {\n    // Update count display\n    this.$el.find('p').text(\`Click count: \${this.state.count || 0}\`);\n  }\n}\n\n// Initialize component\n$(document).ready(() => {\n  const $container = $('#app');\n  const hello = new HelloWorld($container, { name: 'Cringeact' });\n});"
                data-language="javascript"
                data-filepath="examples/hello-world.js"
                data-is-example="true"
                data-output="Component rendered successfully!\nClick count: 0\n→ Click count: 1\n→ Click count: 2"></div>
            </div>

            <!-- API Integration Example -->
            <div>
              <h3 class="text-xl font-semibold text-gray-900 mb-4">API Integration</h3>
              <div class="code-block"
                data-code="import { Component } from '/cringeact/core.js';\nimport { Table } from '/cringeact/components/data.js';\n\nclass UserList extends Component {\n  constructor($el, props, children = []) {\n    super($el, props, children);\n    \n    // Create table component\n    this.table = new Table(this.$el.find('.user-table'), {\n      columns: [\n        { key: 'id', label: 'ID' },\n        { key: 'name', label: 'Name' },\n        { key: 'email', label: 'Email' }\n      ],\n      title: 'Users'\n    });\n  }\n\n  build() {\n    return \`\n      <div class=\"space-y-4\">\n        <div class=\"loading hidden\">\n          <div class=\"animate-spin h-8 w-8 border-b-2 border-blue-600\"></div>\n        </div>\n        <div class=\"user-table\"></div>\n      </div>\n    \`;\n  }\n\n  async loadUsers() {\n    try {\n      this.$el.find('.loading').removeClass('hidden');\n      \n      const response = await fetch('/api/users');\n      const users = await response.json();\n      \n      this.table.setState({ data: users });\n      this.$el.find('.loading').addClass('hidden');\n    } catch (error) {\n      console.error('Failed to load users:', error);\n    }\n  }\n\n  onMount() {\n    this.loadUsers();\n  }\n}\n\n// Usage\nconst userList = new UserList($('#app'), {});\nuserList.loadUsers();"
                data-language="javascript"
                data-filepath="examples/api-integration.js"
                data-is-example="true"
                data-output="Loading users...\n✓ Loaded 5 users\n\nID | Name          | Email\n---|---------------|------------------\n1  | John Doe      | john@example.com\n2  | Jane Smith    | jane@example.com\n3  | Bob Johnson   | bob@example.com"></div>
            </div>

            <!-- Tabs Example -->
            <div>
              <h3 class="text-xl font-semibold text-gray-900 mb-4">Using Tabs Component</h3>
              <div class="code-block"
                data-code="import { Component } from '/cringeact/core.js';\nimport { Tabs } from '/cringeact/components/navigation.js';\n\nclass TabbedContent extends Component {\n  constructor($el, props, children = []) {\n    super($el, props, children);\n    \n    // Create tabs\n    this.tabs = new Tabs(this.$el.find('.tabs-nav'), {\n      tabs: [\n        { id: 'profile', name: 'Profile' },\n        { id: 'settings', name: 'Settings' },\n        { id: 'notifications', name: 'Notifications' }\n      ],\n      activeTab: 'profile'\n    });\n    \n    // Listen to tab changes\n    this.tabs.addClickListener((tabId) => {\n      this.setState({ activeTab: tabId });\n    });\n  }\n\n  build() {\n    return \`\n      <div>\n        <div class=\"tabs-nav mb-6\"></div>\n        <div class=\"tab-content\"></div>\n      </div>\n    \`;\n  }\n\n  render() {\n    const activeTab = this.state.activeTab || 'profile';\n    \n    const content = {\n      profile: '<div class=\"p-4\">Profile Content</div>',\n      settings: '<div class=\"p-4\">Settings Content</div>',\n      notifications: '<div class=\"p-4\">Notifications Content</div>'\n    };\n    \n    this.$el.find('.tab-content').html(content[activeTab]);\n  }\n}\n\n// Initialize\nconst tabbed = new TabbedContent($('#app'), {});"
                data-language="javascript"
                data-filepath="examples/tabs.js"
                data-is-example="true"
                data-output="Tab changed to: profile\n→ Tab changed to: settings\n→ Tab changed to: notifications"></div>
            </div>

            <!-- Form Validation Example -->
            <div>
              <h3 class="text-xl font-semibold text-gray-900 mb-4">Form with Validation</h3>
              <div class="code-block"
                data-code="import { Component } from '/cringeact/core.js';\n\nclass LoginForm extends Component {\n  build() {\n    return \`\n      <form class=\"space-y-4\">\n        <div>\n          <label class=\"block text-sm font-medium text-gray-700\">\n            Email\n          </label>\n          <input \n            type=\"email\" \n            name=\"email\"\n            class=\"mt-1 block w-full rounded-md border-gray-300 shadow-sm\"\n            required\n          />\n          <p class=\"error-email text-red-600 text-sm hidden\"></p>\n        </div>\n        \n        <div>\n          <label class=\"block text-sm font-medium text-gray-700\">\n            Password\n          </label>\n          <input \n            type=\"password\" \n            name=\"password\"\n            class=\"mt-1 block w-full rounded-md border-gray-300 shadow-sm\"\n            required\n          />\n          <p class=\"error-password text-red-600 text-sm hidden\"></p>\n        </div>\n        \n        <button \n          type=\"submit\"\n          class=\"w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700\"\n        >\n          Sign In\n        </button>\n      </form>\n    \`;\n  }\n\n  onMount() {\n    this.$el.find('form').on('submit', async (e) => {\n      e.preventDefault();\n      \n      const formData = new FormData(e.target);\n      const data = Object.fromEntries(formData.entries());\n      \n      // Validate\n      if (!data.email.includes('@')) {\n        this.$el.find('.error-email')\n          .text('Invalid email address')\n          .removeClass('hidden');\n        return;\n      }\n      \n      // Submit\n      try {\n        const response = await fetch('/api/login', {\n          method: 'POST',\n          body: formData\n        });\n        \n        if (response.ok) {\n          const result = await response.json();\n          localStorage.setItem('token', result.access_token);\n          window.location.href = '/dashboard';\n        }\n      } catch (error) {\n        console.error('Login failed:', error);\n      }\n    });\n  }\n}"
                data-language="javascript"
                data-filepath="examples/login-form.js"
                data-is-example="true"
                data-output="Form validation passed\nSubmitting login request...\n✓ Login successful\n→ Redirecting to dashboard"></div>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  renderDeployment() {
    return `
      <div class="space-y-8">
        <section>
          <h2 class="text-2xl font-bold text-gray-900 mb-4">Deployment Guide</h2>
          <p class="text-gray-600 mb-6">
            Multiple deployment options available for different environments and requirements.
          </p>

          <div class="space-y-8">
            <!-- Development Setup -->
            <div>
              <h3 class="text-xl font-semibold text-gray-900 mb-4">Development Setup</h3>

              <div class="space-y-6">
                <div class="command-block"
                  data-command="# Option 1: Using Nix (Recommended)\n# Enter development environment\nnix develop\n\n# Start development servers (frontend on :3000, backend on :8000)\nnix run .#dev\n\n# Run all tests\nnix run .#test"
                  data-language="bash"
                  data-is-example="true"
                  data-output="warning: Git tree '/home/user/cringeact-fastapi-template' is dirty\n• Welcome to Cringeact FastAPI Development Environment\n• Node.js v20.10.0, Python 3.11.7, npm 10.2.3\n\nStarting development servers...\nFrontend server starting on http://localhost:3000\nBackend server starting on http://localhost:8000\n\n✓ Frontend ready\n✓ Backend ready\n✓ WebSocket connection established"></div>

                <div class="command-block"
                  data-command="# Option 2: Using Docker Compose\n# Start all services in development mode\ndocker-compose up\n\n# Run in background\ndocker-compose up -d\n\n# Stop all services\ndocker-compose down"
                  data-language="bash"
                  data-is-example="true"
                  data-output="Creating network \"cringeact-fastapi_default\" with the default driver\nCreating cringeact-fastapi_db_1 ... done\nCreating cringeact-fastapi_backend_1 ... done\nCreating cringeact-fastapi_frontend_1 ... done\n\nbackend_1   | INFO:     Started server process [1]\nbackend_1   | INFO:     Uvicorn running on http://0.0.0.0:8000\nfrontend_1  | Server running at http://localhost:3000/"></div>
              </div>
            </div>

            <!-- Production Deployment -->
            <div>
              <h3 class="text-xl font-semibold text-gray-900 mb-4">Production Deployment</h3>

              <div class="space-y-6">
                <div class="command-block"
                  data-command="# Build production Docker image\ndocker build -f Dockerfile.production -t cringeact-fastapi-app .\n\n# Run production container\ndocker run -p 8000:8000 \\\n  -e SECRET_KEY=\"your-production-secret-key-here\" \\\n  -e DATABASE_URL=\"postgresql://user:pass@host:5432/db\" \\\n  cringeact-fastapi-app"
                  data-language="bash"
                  data-is-example="true"
                  data-output="[+] Building 142.7s (18/18) FINISHED\nSuccessfully tagged cringeact-fastapi-app:latest\n\nStarting cringeact-fastapi-app...\nINFO:     Started server process [1]\nINFO:     Waiting for application startup.\nINFO:     Application startup complete.\nINFO:     Uvicorn running on http://0.0.0.0:8000"></div>

                <div class="command-block"
                  data-command="# Nix production build\nnix build .\n\n# Run production app\nnix run .#run\n\n# Or build and copy to production server\nnix build .\ncp -r result/* /opt/cringeact-fastapi-app/"
                  data-language="bash"
                  data-is-example="true"
                  data-output="warning: Git tree '/home/user/cringeact-fastapi-template' is dirty\nbuilding the system...\nthese 127 derivations will be built:\n...\n/nix/store/jkl012-cringeact-fastapi-app\n\nProduction server starting on http://0.0.0.0:8000\nINFO:     Application startup complete."></div>
              </div>
            </div>

            <!-- Environment Configuration -->
            <div>
              <h3 class="text-xl font-semibold text-gray-900 mb-4">Environment Configuration</h3>

              <div class="space-y-6">
                <div class="code-block"
                  data-code="# Production environment variables\nSECRET_KEY=your-super-secret-key-change-this-in-production\nACCESS_TOKEN_EXPIRE_MINUTES=30\nDATABASE_URL=postgresql://username:password@localhost:5432/myapp\nCORS_ORIGINS=https://yourdomain.com,https://www.yourdomain.com\n\n# Optional configurations\nENVIRONMENT=production\nLOG_LEVEL=info\nSENTRY_DSN=https://your-sentry-dsn@sentry.io/project-id"
                  data-language="bash"
                  data-filepath=".env"
                  data-is-example="true"
                  data-output="Environment configuration loaded successfully:\n✓ SECRET_KEY: Set (64 characters)\n✓ ACCESS_TOKEN_EXPIRE_MINUTES: 30\n✓ DATABASE_URL: postgresql://***:***@localhost:5432/myapp\n✓ CORS_ORIGINS: 2 origins configured\n✓ ENVIRONMENT: production\n✓ LOG_LEVEL: info\n✓ SENTRY_DSN: Configured\n\nAll required environment variables are set.\nProduction mode enabled."></div>
              </div>
            </div>

            <!-- Production Checklist -->
            <div class="bg-amber-50 border border-amber-200 rounded-lg p-6">
              <h3 class="font-semibold text-amber-900 mb-3">📋 Production Checklist</h3>
              <ul class="space-y-2 text-amber-800">
                <li>✅ Set secure SECRET_KEY environment variable</li>
                <li>✅ Configure proper CORS origins</li>
                <li>✅ Set up production database (PostgreSQL recommended)</li>
                <li>✅ Configure reverse proxy (nginx/traefik)</li>
                <li>✅ Set up SSL/TLS certificates</li>
                <li>✅ Configure logging and monitoring</li>
                <li>✅ Set up backup strategy</li>
                <li>✅ Configure error tracking (Sentry)</li>
                <li>✅ Set up health checks</li>
                <li>✅ Configure auto-restart policies</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    `;
  }
}

// ============================================
// PAGE INITIALIZATION
// ============================================

$(document).ready(() => {
  const $app = $('#app');
  const docs = new Documentation($app, {}, []);
});

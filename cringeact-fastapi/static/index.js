import { Component } from '/cringeact/core.js';

// ============================================
// API CLIENT
// ============================================

class LandingApiClient {
  /**
   * Get hero section data
   * @returns {Promise<{title: string, description: string}>}
   */
  async getHeroData() {
    const res = await fetch('/api/landing/hero');
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
    return res.json();
  }
}

// ============================================
// LANDING PAGE COMPONENT
// ============================================

class Landing extends Component {
  constructor($el, props, children = []) {
    super($el, props, children);
    this.$title = this.$el.find('.hero-title');
    this.$description = this.$el.find('.hero-description');
  }

  build() {
    return `
      <div class="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
        <div class="max-w-4xl mx-auto text-center px-4 py-12">
          <!-- Hero Section -->
          <h1 class="hero-title text-6xl font-bold text-white mb-6 fade-in">
            Welcome to Cringeact + FastAPI
          </h1>
          <p class="hero-description text-xl text-white/90 mb-8 fade-in">
            A modern fullstack template with zero build step
          </p>

          <!-- Features -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div class="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-white">
              <div class="text-4xl mb-3">⚡</div>
              <h3 class="text-lg font-semibold mb-2">Zero Build</h3>
              <p class="text-sm text-white/80">No Node.js, no webpack, just refresh your browser</p>
            </div>
            <div class="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-white">
              <div class="text-4xl mb-3">🚀</div>
              <h3 class="text-lg font-semibold mb-2">FastAPI Backend</h3>
              <p class="text-sm text-white/80">Modern Python API with automatic docs</p>
            </div>
            <div class="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-white">
              <div class="text-4xl mb-3">🎨</div>
              <h3 class="text-lg font-semibold mb-2">Tailwind CSS</h3>
              <p class="text-sm text-white/80">Utility-first styling via CDN</p>
            </div>
          </div>

          <!-- CTA Buttons -->
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/pages/dashboard/"
              class="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors shadow-lg"
            >
              View Dashboard
            </a>
            <a
              href="/pages/docs/"
              class="px-8 py-3 bg-blue-700 text-white rounded-lg font-semibold hover:bg-blue-800 transition-colors shadow-lg"
            >
              Documentation
            </a>
            <a
              href="/pages/showcase/"
              class="px-8 py-3 bg-purple-700 text-white rounded-lg font-semibold hover:bg-purple-800 transition-colors shadow-lg"
            >
              Component Showcase
            </a>
          </div>

          <!-- Quick Start -->
          <div class="mt-16 text-left bg-gray-900/50 backdrop-blur-sm rounded-lg p-6 text-white">
            <h3 class="text-lg font-semibold mb-4">Quick Start</h3>
            <pre class="text-sm overflow-x-auto"><code class="text-green-400"># With Docker
docker-compose up

# With Nix
nix run .#dev

# Manual
pip install -e .
uvicorn main:app --reload</code></pre>
            <p class="mt-4 text-sm text-white/70">
              Visit <span class="text-blue-300">http://localhost:8000</span>
            </p>
          </div>
        </div>
      </div>
    `;
  }

  render() {
    if (this.state.title) {
      this.$title.text(this.state.title);
    }
    if (this.state.description) {
      this.$description.text(this.state.description);
    }
  }
}

// ============================================
// PAGE INITIALIZATION
// ============================================

$(document).ready(async () => {
  const $app = $('#app');
  const api = new LandingApiClient();
  const landing = new Landing($app, {}, []);

  // Try to load dynamic data
  try {
    const data = await api.getHeroData();
    landing.setState(data);
  } catch (error) {
    console.warn('Could not load hero data, using defaults:', error.message);
    // Page still works with default content
  }
});

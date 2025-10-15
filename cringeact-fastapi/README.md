# Cringeact-FastAPI Template

> *"I am cringe, but I am free"*
> — Some people, probably

A modern fullstack web application template with **zero build step**. Write ES6 modules, refresh your browser, and see changes instantly.

## Features

- **⚡ Zero Build**: No Node.js, no webpack, no bundlers. Just refresh your browser.
- **🎨 Cringeact.js**: Minimal jQuery-based component framework (~200 lines)
- **🚀 FastAPI Backend**: Modern Python API with automatic documentation
- **💅 Tailwind CSS**: Utility-first styling via CDN
- **📊 Chart.js**: Beautiful charts and visualizations
- **🔒 Type-Safe**: JSDoc comments for autocomplete without TypeScript
- **🐳 Docker Ready**: Full Docker Compose configuration
- **❄️ Nix Flake**: Reproducible development environment
- **🧪 Tested**: Comprehensive test suite with pytest

## Tech Stack

### Frontend
- **Cringeact.js**: Custom component library with React-like patterns
- **jQuery**: DOM manipulation and event handling
- **Tailwind CSS**: Utility-first CSS framework (via CDN)
- **Chart.js**: Charts and data visualization (via CDN)
- **ES6 Modules**: Native browser modules, no transpilation

### Backend
- **FastAPI**: Modern Python web framework
- **SQLAlchemy**: SQL toolkit and ORM
- **Pydantic**: Data validation using Python type hints
- **JWT Auth**: Token-based authentication
- **WebSockets**: Real-time communication

## Quick Start

### Option 1: Docker (Recommended)

```bash
# Development mode (with hot reload)
docker-compose up

# Production mode
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up
```

Visit http://localhost:8000

### Option 2: Nix Flake

```bash
# Development server with hot reload
nix run .#dev

# Production server
nix run .#prod

# Enter development shell
nix develop
```

### Option 3: Manual Setup

```bash
# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -e .

# Run development server
uvicorn main:app --reload --port 8000
```

Visit http://localhost:8000

## Project Structure

```
cringeact-fastapi/
├── main.py                          # FastAPI application
├── static/                          # Frontend files
│   ├── cringeact/                   # Framework core
│   │   ├── core.js                  # Component base class
│   │   ├── index.js                 # Barrel exports
│   │   └── components/              # Component suites
│   │       ├── forms.js             # Button, Input, Select, etc.
│   │       ├── data.js              # StatCard, Table, List, Badge
│   │       ├── layout.js            # Card, Container, Grid, Stack
│   │       ├── navigation.js        # Navigation, Tabs, Breadcrumb
│   │       ├── code.js              # CodeBlock, CommandWithOutput
│   │       ├── charts.js            # LineChart, PieChart, BarChart
│   │       └── feedback.js          # Alert, Toast, Modal, Spinner
│   ├── pages/                       # Application pages
│   │   ├── dashboard/               # Dashboard page
│   │   ├── docs/                    # Documentation pages
│   │   └── showcase/                # Component showcase
│   ├── index.html                   # Landing page HTML
│   ├── index.js                     # Landing page JS
│   └── styles.css                   # Global styles
├── tests/                           # Test suite
│   ├── test_api.py                  # API endpoint tests
│   ├── test_static_files.py         # Security tests
│   └── test_websocket.py            # WebSocket tests
├── Dockerfile                       # Production Docker image
├── docker-compose.yml               # Development configuration
├── docker-compose.prod.yml          # Production overrides
├── flake.nix                        # Nix flake configuration
├── pyproject.toml                   # Python dependencies
└── README.md                        # This file
```

## Cringeact.js Framework

### Component Lifecycle

```javascript
import { Component } from '/cringeact/core.js';

class MyComponent extends Component {
  constructor($el, props, children = []) {
    super($el, props, children);
    // Constructor runs AFTER build() and onMount()
    this.$myButton = this.$el.find('[data-action="submit"]');
  }

  build() {
    // Returns HTML structure (runs first)
    return `
      <div class="p-4">
        <h1>${this.props.title}</h1>
        <button data-action="submit">Click me</button>
      </div>
    `;
  }

  onMount() {
    // Setup event listeners (runs after build)
    this.$el.on('click', '[data-action="submit"]', () => {
      this.handleClick();
    });
  }

  render() {
    // Update DOM based on state (readonly)
    if (this.state.loading) {
      this.$myButton.prop('disabled', true);
    }
  }

  handleClick() {
    // User interaction triggers state change
    this.setState({ loading: true });
  }
}
```

### Component Composition

```javascript
import { Component } from '/cringeact/core.js';
import { Button, Input } from '/cringeact/index.js';

class Form extends Component {
  constructor($el, props, children = []) {
    super($el, props, children);

    // Create child components
    this.nameInput = new Input(this.$el.find('.name-input'), {
      placeholder: 'Enter name'
    });

    this.submitBtn = new Button(this.$el.find('.submit-btn'), {
      variant: 'primary'
    });
  }

  build() {
    return `
      <form>
        <div class="name-input"></div>
        <div class="submit-btn"></div>
      </form>
    `;
  }

  render() {
    // Update child components via setState
    if (this.state.submitting) {
      this.submitBtn.setState({ disabled: true });
    }
  }
}
```

## API Development

### Adding New Endpoints

```python
# main.py

@app.get("/api/my-endpoint")
async def my_endpoint():
    return {"data": "example"}

@app.post("/api/create-item")
async def create_item(item: ItemCreate, current_user: User = Depends(get_current_user)):
    # Authenticated endpoint
    return {"created": True}
```

### Frontend API Client

```javascript
// pages/my-page/index.js

class MyApiClient {
  async getData() {
    const res = await fetch('/api/my-endpoint');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  }
}
```

## Testing

```bash
# Run all tests
pytest

# Run with coverage
pytest --cov=. --cov-report=html

# Run specific test file
pytest tests/test_api.py

# Run with verbose output
pytest -v
```

## Deployment

### Production Checklist

- [ ] Change `SECRET_KEY` in environment variables
- [ ] Set `DEBUG=false`
- [ ] Configure proper database (replace SQLite)
- [ ] Set up HTTPS/TLS certificates
- [ ] Configure CORS if needed
- [ ] Set up monitoring and logging
- [ ] Review security settings

### Environment Variables

Copy `.env.example` to `.env` and customize:

```bash
ENVIRONMENT=production
DEBUG=false
SECRET_KEY=your-secure-random-string
PORT=8000
LOG_LEVEL=info
```

## Development

### File Structure Conventions

- **HTML Files**: One per page in `static/pages/{page}/index.html`
- **Page JS**: Corresponding `static/pages/{page}/index.js`
- **Components**: Organized by type in `static/cringeact/components/`
- **API Routes**: All under `/api/*` prefix in `main.py`
- **Styling**: Inline Tailwind classes in `build()` methods

### Styling Guidelines

1. **`id` and `class` for structure**: Each component uses `id` and `class` attributes to establish structural integrity - child components query for these to mount themselves
2. **`data-*` for behavior**: Use data attributes for JavaScript event delegation and dynamic behavior
3. **Tailwind for styling**: Apply utility classes inline in component `build()` methods
4. **Global styles sparingly**: Only for animations, fonts, and resets that Tailwind can't handle

### Adding New Components

```javascript
// static/cringeact/components/my-suite.js

import { Component } from '../core.js';

export class MyComponent extends Component {
  build() {
    return `<div class="p-4">${this.props.text}</div>`;
  }
}

// Add to static/cringeact/index.js
export { MyComponent } from './components/my-suite.js';
```

## Documentation

- **Getting Started**: Visit `/pages/docs/` after starting the server
- **API Reference**: Component and API documentation at `/pages/docs/api-reference.html`
- **Code Examples**: Practical examples at `/pages/docs/code-examples.html`
- **Component Showcase**: Live examples at `/pages/showcase/`

## License

MIT License - feel free to use this template for your projects.

## Credits

Built with ❤️ using:
- [FastAPI](https://fastapi.tiangolo.com/)
- [jQuery](https://jquery.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Chart.js](https://www.chartjs.org/)

---

**Happy coding with zero build steps!** ⚡

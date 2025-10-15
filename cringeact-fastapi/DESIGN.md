# Cringeact-FastAPI Design Document

## Philosophy

This template embodies a radically simple approach to fullstack web development: **zero build step**. Every design decision flows from this core principle.

### Core Principles

1. **Immediacy**: Write code → Refresh browser → See results
2. **Locality of Behavior**: Related code stays together
3. **Progressive Enhancement**: Start simple, add complexity only when needed
4. **No Magic**: Transparent, understandable abstractions
5. **Standards-Based**: Use web platform features, not proprietary tools

## Architecture Overview

### Unified Application

Backend and frontend are **one interconnected application**, not separate services:

- FastAPI serves both API endpoints (`/api/*`) and static files (`/`)
- No CORS configuration needed (same-origin)
- Simplified deployment (one container, one process)
- Shared concerns (auth, sessions) managed in one place

### Technology Choices

#### Why No Build Step?

Modern browsers support ES6 modules natively. We leverage this to eliminate:
- Node.js dependency
- Webpack/Vite/Rollup configuration
- Transpilation delays
- Source map confusion
- Build pipeline debugging

**Trade-off**: We accept CDN dependencies and no code minification in exchange for instant feedback and zero tooling complexity.

#### Why jQuery?

jQuery provides:
- Stable, well-understood API
- Excellent browser compatibility
- Small enough to load from CDN (~30KB gzipped)
- Perfect for DOM manipulation without virtual DOM overhead

**Trade-off**: We accept jQuery's imperative style in exchange for simplicity and avoiding React/Vue build requirements.

#### Why Tailwind CSS via CDN?

Tailwind via CDN offers:
- No PostCSS build step
- No PurgeCSS configuration
- Utility-first styling co-located with markup
- Instant updates to Tailwind version

**Trade-off**: We accept larger CSS bundle (~3MB uncompressed, ~300KB compressed) in exchange for zero configuration.

#### Why FastAPI?

FastAPI provides:
- Automatic API documentation (OpenAPI/Swagger)
- Type hints and validation via Pydantic
- Async/await support
- Modern Python patterns
- WebSocket support

## Cringeact.js Framework

### Design Goals

Create a **minimal component framework** that:
- Mimics React patterns developers already know
- Stays under 200 lines of code
- Provides lifecycle hooks
- Enables component composition
- Maintains unidirectional data flow

### Component Lifecycle

```
1. Constructor called with ($el, props, children)
   ↓
2. super() calls build() → returns HTML string
   ↓
3. super() injects HTML into $el
   ↓
4. super() calls onMount()
   ↓
5. Constructor continues (child component creation)
   ↓
6. User interaction triggers setState()
   ↓
7. setState() merges new state
   ↓
8. setState() calls render()
   ↓
9. render() updates DOM (readonly state access)
```

### State Management

**Unidirectional Flow:**
```
User Event → Event Handler → setState() → State Update → render() → DOM Update
```

**Key Invariants:**
- `render()` NEVER calls `setState()` (prevents infinite loops)
- `setState()` MAY call child's `setState()` (composition)
- `render()` reads state as **readonly** (no mutations)
- State updates are **merged**, not replaced

### Component Patterns

#### Data Flow

```javascript
class Parent extends Component {
  constructor($el, props, children) {
    super($el, props, children);
    this.child = new Child(this.$el.find('.child'), {...});
  }

  render() {
    // Parent state flows down to child
    this.child.setState({ value: this.state.parentValue });
  }
}
```

#### Event Bubbling

```javascript
class Child extends Component {
  onMount() {
    // Events bubble up via callbacks
    this.$el.on('click', '[data-action="submit"]', () => {
      this.props.onSubmit?.(this.state.value);
    });
  }
}

class Parent extends Component {
  constructor($el, props, children) {
    super($el, props, children);
    this.child = new Child(this.$el.find('.child'), {
      onSubmit: (value) => this.handleSubmit(value)
    });
  }

  handleSubmit(value) {
    this.setState({ submitted: true });
  }
}
```

### Styling Strategy

**Three-Layer System:**

1. **Tailwind Utilities** (90% of styling): Inline in `build()` methods
2. **Global Styles** (animations, fonts, reset): `static/styles.css`
3. **Custom CSS** (rare edge cases): Avoid or add to global styles

**Separation of Concerns:**
- `class` / `id` → Styling targets
- `data-*` → JavaScript behavior

**Why Inline Styles in Components?**
- **Locality**: Markup and styling in one place
- **Portability**: Copy component, get all styles
- **No Conflicts**: No global class name collisions
- **Searchability**: Find all uses of a style

**Trade-off**: HTML is more verbose, but knowledge stays local.

## File Organization

### Directory Structure

```
static/
├── cringeact/              # Framework (never edited after setup)
│   ├── core.js             # Base Component class
│   ├── index.js            # Barrel exports
│   └── components/         # Component suites
├── pages/                  # Application pages
│   └── {page}/
│       ├── index.html      # HTML structure
│       ├── index.js        # Page component + ApiClient
│       └── views/          # Sub-views (for tabs, etc.)
├── index.html              # Landing page
├── index.js                # Landing page JS
└── styles.css              # Global styles only
```

### Why One HTML Per Page?

**Instead of SPA routing**, we use:
- Multiple HTML files (`/pages/dashboard/`, `/pages/docs/`)
- Browser navigation (no client-side router)
- Hash-based routing within pages (for tabs/views)

**Benefits:**
- Simpler mental model
- Better SEO (real pages, not JS-rendered)
- Faster initial load (no router bundle)
- Browser back/forward works naturally

**Trade-off**: Full page reloads on navigation, but instant for same-page tabs.

## API Design

### Endpoint Organization

**Convention:**
- All API routes under `/api/*` prefix
- Static files catch-all at `/`
- API routes defined **before** static files mount

```python
# API routes (higher priority)
@app.get("/api/users")
async def get_users(): ...

# Static files (catch-all, lower priority)
app.mount("/", SafeStaticFiles(...), name="static")
```

### Per-Page API Clients

Each page defines its own `ApiClient` class:

```javascript
// pages/dashboard/index.js

class DashboardApiClient {
  async getStats() {
    const res = await fetch('/api/dashboard/stats');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  }
}
```

**Why Not Global API Client?**
- **Locality**: API calls near the components that use them
- **Type Safety**: JSDoc types specific to page's needs
- **No Over-fetching**: Each page only imports what it needs
- **Discoverability**: See all page's API calls in one place

## Security

### SafeStaticFiles

**Problem**: FastAPI's `StaticFiles` would serve ANY file, including:
- `.env` (secrets)
- `main.py` (source code)
- `pyproject.toml` (dependencies)

**Solution**: Custom `SafeStaticFiles` class with:
- **Extension Whitelist**: Only serve known-safe extensions
- **Filename Blacklist**: Block sensitive files by name
- **Hidden File Check**: Reject paths with `.` prefix
- **Case-Insensitive**: Convert to lowercase before checking

**Defense in Depth:**
1. Extension check (`.py` → 404)
2. Filename check (`main.py` → 404)
3. Hidden file check (`.env` → 404)
4. Path traversal protection (built into Starlette)

### Authentication Flow

**JWT-based token auth:**

```
1. User submits credentials → /api/login
2. Server validates → returns JWT token
3. Client stores token (localStorage/sessionStorage)
4. Client sends token in Authorization header
5. Server validates token → returns user object
6. Protected endpoints use Depends(get_current_user)
```

**Why JWT?**
- Stateless (no server-side session storage)
- Works across multiple servers
- Can include claims (user ID, roles)
- Standard, well-understood

**Security Measures:**
- Passwords hashed with bcrypt
- Token expiration (30 minutes default)
- HTTPS required in production
- No sensitive data in JWT payload

## Deployment

### Docker Strategy

**Two-stage build:**
1. **Builder stage**: Install dependencies
2. **Runtime stage**: Copy only what's needed

**Benefits:**
- Smaller final image
- Faster deployments
- No build tools in production

**Development vs Production:**
- Dev: Volume mounts for hot reload
- Prod: No volumes, multiple workers, restart policy

### Nix Flake

**Why Nix?**
- Reproducible builds
- Declarative dependencies
- No "works on my machine"
- Fast switching between projects

**Flake outputs:**
- `default`: Development server
- `dev`: Hot reload server
- `prod`: Production server
- `devShell`: Development environment

## Testing Strategy

### Test Organization

```
tests/
├── test_api.py           # Endpoint tests
├── test_static_files.py  # Security tests
└── test_websocket.py     # WebSocket tests
```

### Test Database

Each test gets a **fresh SQLite database**:
- Created in `/tmp`
- Isolated from other tests
- Deleted after test completes

**Why not shared test DB?**
- Tests can run in parallel
- No test interdependencies
- Clean slate for each test

### What We Test

1. **API Endpoints**: All CRUD operations
2. **Authentication**: Register, login, protected routes
3. **Security**: SafeStaticFiles blocking
4. **WebSockets**: Connection, broadcast, disconnect
5. **Error Cases**: 404s, 401s, validation errors

**What We Don't Test:**
- Frontend JavaScript (no browser automation)
- CSS rendering
- Chart.js integration

**Trade-off**: Backend-heavy testing, frontend tested manually.

## Performance Considerations

### Frontend Loading

**Initial Page Load:**
1. HTML (~2KB)
2. jQuery from CDN (~30KB gzipped)
3. Tailwind from CDN (~300KB gzipped)
4. Chart.js from CDN (~60KB gzipped)
5. Cringeact core (~2KB)
6. Page JS (~5-10KB)

**Total: ~400KB gzipped on first visit**

**Subsequent Pages:**
- CDN assets cached
- Only load page-specific JS

**Optimization Opportunities:**
- Use specific Tailwind build (requires build step, defeats purpose)
- Self-host CDN assets (cache control)
- HTTP/2 for parallel downloads

### Backend Performance

**Database:**
- SQLite for development (single file)
- PostgreSQL recommended for production
- Connection pooling via SQLAlchemy

**Async/Await:**
- FastAPI uses async for I/O-bound operations
- WebSocket connections handled asynchronously
- Database queries run in thread pool

**Scaling:**
- Stateless design (JWT auth)
- Horizontal scaling via multiple workers
- WebSocket scaling requires sticky sessions or Redis

## Design Trade-offs

### What We Gained

✅ Zero build step → instant feedback
✅ Simple tooling → less to learn
✅ Unified app → simplified deployment
✅ Standards-based → long-term stability
✅ Transparent → easy to debug

### What We Sacrificed

❌ Bundle size → larger initial download
❌ TypeScript → no compile-time type checking
❌ Tree shaking → load unused Tailwind classes
❌ Code splitting → no lazy loading
❌ Hot module replacement → full page reload

### When to Choose This Template

**Good Fit:**
- Internal tools and dashboards
- Prototypes and MVPs
- Learning projects
- Small to medium apps
- Teams that value simplicity

**Poor Fit:**
- Large-scale SPAs
- Performance-critical apps
- Complex state management needs
- Teams requiring TypeScript
- Apps with huge component libraries

## Future Directions

### Potential Enhancements

**Without Breaking Philosophy:**
- CSS-in-JS library (no build step)
- Custom Tailwind config (via CDN builder)
- Service workers (offline support)
- Web Components (native encapsulation)

**Would Require Build Step:**
- TypeScript
- CSS purging
- Code minification
- Image optimization

## Conclusion

Cringeact-FastAPI proves that **modern web development doesn't require complex tooling**. By embracing web standards and accepting reasonable trade-offs, we achieve a development experience that is:

- **Fast**: No build step means instant feedback
- **Simple**: Fewer moving parts means less to break
- **Transparent**: What you write is what runs
- **Productive**: Focus on features, not tooling

The template demonstrates that **immediacy and simplicity** are achievable without sacrificing power or scalability—if you're willing to think differently about the tools you use.

/**
 * Cringeact.js - Minimal jQuery-based UI Component Framework
 *
 * A simple component framework with zero build requirements.
 * Components manage their own DOM subtree and state.
 *
 * LIFECYCLE:
 * 1. constructor($el, props, children) - Create instance
 * 2. build() - Generate HTML structure (called in constructor)
 * 3. HTML injected into $el
 * 4. onMount() - Set up event listeners (called in constructor)
 * 5. setState(state) - Update state and trigger render
 * 6. render() - Update DOM to reflect state
 *
 * DESIGN PRINCIPLES:
 * - Explicit over implicit
 * - Static structure (build), dynamic content (render)
 * - Unidirectional data flow: setState → update state → render → update DOM
 * - Composition: parent.setState() can call child.setState()
 */

export class Component {
  /**
   * Creates a new Component instance
   *
   * @param {jQuery} $el - jQuery element this component controls (MUST already exist in DOM)
   * @param {Object} props - Immutable configuration/properties
   * @param {Array|Object} children - Child components or data structures
   *
   * @example
   * const $container = $('#app');
   * const app = new MyComponent($container, { title: 'Hello' }, []);
   */
  constructor($el, props = {}, children = []) {
    /**
     * jQuery element this component controls
     * @type {jQuery}
     */
    this.$el = $el;

    /**
     * Immutable configuration passed to this component
     * Use for settings that don't change after initialization
     * @type {Object}
     */
    this.props = props;

    /**
     * Child components or child data
     * @type {Object|Array}
     */
    this.children = children;

    /**
     * Mutable state for this component
     * Updated via setState(), which triggers render()
     * @type {Object}
     */
    this.state = {};

    // Auto-initialize: build structure, then set up event listeners
    this.$el.html(this.build());
    this.onMount();
  }

  /**
   * Creates the initial HTML structure for this component
   *
   * Override this method to define your component's static layout.
   * The returned HTML will be injected into this.$el during construction.
   *
   * ATTRIBUTE USAGE (CRITICAL FOR STRUCTURAL INTEGRITY):
   * - `id` and `class`: Used for structural integrity - child components use these
   *   to locate their mount points. These establish the component hierarchy.
   * - `data-*`: Used for behavioral hooks, event delegation, and dynamic content
   * - `name`: Used on form inputs for data extraction
   *
   * BEST PRACTICES:
   * - Use semantic class names for child component mount points (e.g., `.user-card__header`)
   * - Use unique IDs when child components need specific mount points
   * - Use data-* attributes for event delegation and state binding
   * - Keep structure data-agnostic - actual content comes from render()
   * - Use Tailwind CSS classes for styling (inline in template)
   *
   * @returns {string} HTML string representing component structure
   *
   * @example
   * build() {
   *   return `
   *     <div class="bg-white shadow rounded-lg p-5">
   *       <div class="user-card__header text-lg font-bold"></div>
   *       <div class="user-card__content text-gray-600"></div>
   *       <button class="user-card__btn" data-action="edit">Edit</button>
   *     </div>
   *   `;
   * }
   *
   * // Then in constructor, capture references:
   * this.$header = this.$el.find('.user-card__header');
   * this.$content = this.$el.find('.user-card__content');
   *
   * // In onMount(), use data-* for behavior:
   * this.$el.on('click', '[data-action="edit"]', () => this.handleEdit());
   */
  build() {
    return '<div>Override build() to create your component structure</div>';
  }

  /**
   * Updates the DOM to reflect the current state
   *
   * Override this method to define how state changes are reflected in the UI.
   * Called automatically by setState() after state is updated.
   *
   * IMPORTANT: render() ONLY reads this.state and updates DOM.
   * It NEVER modifies this.state or calls setState().
   *
   * PATTERNS:
   *
   * Simple components update their own DOM:
   *   render() {
   *     this.$content.text(this.state.message || '');
   *     this.$title.text(this.state.title || 'Untitled');
   *   }
   *
   * Components with dynamic lists:
   *   render() {
   *     const html = (this.state.items || []).map(item =>
   *       `<div class="item">${item.name}</div>`
   *     ).join('');
   *     this.$items.html(html);
   *   }
   *
   * Composite components delegate to children:
   *   render() {
   *     if (this.state.headerData) {
   *       this.header.setState(this.state.headerData);
   *     }
   *     if (this.state.footerData) {
   *       this.footer.setState(this.state.footerData);
   *     }
   *   }
   *
   * @returns {void}
   */
  render() {
    // Base implementation does nothing
    // Override to update DOM based on this.state
  }

  /**
   * Sets up event listeners and performs post-initialization setup
   *
   * Called automatically after build() injects HTML into the DOM.
   * Override this to attach event handlers, initialize third-party plugins,
   * or perform any setup that requires the DOM to be ready.
   *
   * PATTERNS:
   *
   * Direct event handling:
   *   onMount() {
   *     this.$submitBtn.on('click', () => {
   *       this.handleSubmit();
   *     });
   *   }
   *
   * Event delegation for dynamic content:
   *   onMount() {
   *     this.$el.on('click', '[data-action="delete"]', (e) => {
   *       const id = $(e.currentTarget).data('item-id');
   *       this.handleDelete(id);
   *     });
   *   }
   *
   * Multiple events on same element:
   *   onMount() {
   *     this.$input
   *       .on('focus', () => this.handleFocus())
   *       .on('blur', () => this.handleBlur())
   *       .on('input', () => this.handleInput());
   *   }
   *
   * @returns {void}
   */
  onMount() {
    // Base implementation does nothing
    // Override to set up event listeners, initialize plugins, etc.
  }

  /**
   * Updates component state and triggers re-render
   *
   * Call this method to update the component's state. It will:
   * 1. Merge new state into existing state (doesn't replace)
   * 2. Call render() to update the DOM
   *
   * In composite components, override this to propagate state to children:
   * 1. Merge new state into this.state
   * 2. Update children's state by calling their setState()
   * 3. Call render()
   *
   * @param {Object} state - New state object (merged with current state)
   * @returns {void}
   *
   * @example
   * // Simple component - just merge and render
   * setState(state) {
   *   this.state = { ...this.state, ...state };
   *   this.render();
   * }
   *
   * @example
   * // Composite component - propagate to children first
   * setState(state) {
   *   this.state = { ...this.state, ...state };
   *
   *   // Update children with their portion of state
   *   if (this.state.headerData) {
   *     this.header.setState(this.state.headerData);
   *   }
   *   if (this.state.sidebarData) {
   *     this.sidebar.setState(this.state.sidebarData);
   *   }
   *
   *   // Then render (which may also update DOM)
   *   this.render();
   * }
   */
  setState(state) {
    // Merge new state (don't replace entirely)
    this.state = { ...this.state, ...state };
    this.render();
  }
}

/**
 * Form - Specialized Component subclass for form handling
 *
 * Extends Component with form-specific functionality:
 * - getState() method to extract typed data from form inputs
 * - Automatic form submission handling
 * - Input validation helpers
 *
 * USAGE:
 * 1. Override build() to create form structure with named inputs
 * 2. Override getState() to extract and type-cast form data
 * 3. Override handleSubmit() to process the form data
 *
 * BEST PRACTICES:
 * - Use `name` attributes on inputs for form data extraction
 * - Use `id` and `class` for structural integrity (child component mounting)
 * - Use `data-*` for behavioral hooks and validation rules
 */
export class Form extends Component {
  /**
   * Creates a new Form component
   *
   * @param {jQuery} $el - jQuery element (should be <form> or contain <form>)
   * @param {Object} props - Form configuration
   * @param {Array|Object} children - Child components
   */
  constructor($el, props = {}, children = []) {
    super($el, props, children);

    // Automatically bind form submission
    this.$form = this.$el.is('form') ? this.$el : this.$el.find('form');
    if (this.$form.length) {
      this.$form.on('submit', (e) => {
        e.preventDefault();
        this.handleSubmit(this.getState());
      });
    }
  }

  /**
   * Extracts form data from input elements and returns typed object
   *
   * Override this method to:
   * 1. Read values from form inputs
   * 2. Type-cast and validate the data
   * 3. Return a structured object
   *
   * The returned object structure is specific to each Form subclass.
   *
   * @returns {Object} Form data extracted from inputs
   *
   * @example
   * // Simple login form
   * getState() {
   *   return {
   *     username: this.$el.find('[name="username"]').val().trim(),
   *     password: this.$el.find('[name="password"]').val(),
   *     rememberMe: this.$el.find('[name="remember"]').is(':checked')
   *   };
   * }
   *
   * @example
   * // Complex form with validation
   * getState() {
   *   const email = this.$el.find('[name="email"]').val().trim();
   *   const age = parseInt(this.$el.find('[name="age"]').val(), 10);
   *
   *   return {
   *     email: email,
   *     age: isNaN(age) ? null : age,
   *     preferences: {
   *       newsletter: this.$el.find('[name="newsletter"]').is(':checked'),
   *       theme: this.$el.find('[name="theme"]').val()
   *     }
   *   };
   * }
   *
   * @example
   * // Form with dynamic fields
   * getState() {
   *   const items = [];
   *   this.$el.find('.item-row').each((i, row) => {
   *     const $row = $(row);
   *     items.push({
   *       name: $row.find('[name="item-name"]').val(),
   *       quantity: parseInt($row.find('[name="item-qty"]').val(), 10) || 0
   *     });
   *   });
   *   return { items };
   * }
   */
  getState() {
    // Base implementation uses FormData API
    if (!this.$form || !this.$form.length) {
      console.warn('Form.getState(): No form element found');
      return {};
    }

    const formData = new FormData(this.$form[0]);
    const data = {};

    for (const [key, value] of formData.entries()) {
      // Handle multiple values for same name (checkboxes, multi-select)
      if (data.hasOwnProperty(key)) {
        // Convert to array if not already
        if (!Array.isArray(data[key])) {
          data[key] = [data[key]];
        }
        data[key].push(value);
      } else {
        data[key] = value;
      }
    }

    return data;
  }

  /**
   * Handles form submission with extracted data
   *
   * Override this method to process form data.
   * Called automatically when form is submitted (preventDefault is handled).
   *
   * @param {Object} data - Form data from getState()
   * @returns {void}
   *
   * @example
   * handleSubmit(data) {
   *   this.setState({ submitting: true, error: null });
   *
   *   fetch('/api/login', {
   *     method: 'POST',
   *     headers: { 'Content-Type': 'application/json' },
   *     body: JSON.stringify(data)
   *   })
   *     .then(res => res.json())
   *     .then(result => {
   *       this.setState({ submitting: false, success: true });
   *       this.props.onSuccess?.(result);
   *     })
   *     .catch(err => {
   *       this.setState({ submitting: false, error: err.message });
   *     });
   * }
   */
  handleSubmit(data) {
    console.log('Form submitted:', data);
    // Override this method to handle form submission
  }

  /**
   * Resets the form to initial state
   *
   * Clears all form inputs and resets component state.
   * Call this after successful submission or when user cancels.
   *
   * @returns {void}
   */
  reset() {
    if (this.$form && this.$form.length) {
      this.$form[0].reset();
    }
    this.setState({ error: null, success: false, submitting: false });
  }
}

import { Component } from '/cringeact/core.js';
import { CodeWithOutput, CommandWithOutput } from '/cringeact/components/code.js';

// ============================================
// CODE EXAMPLES COMPONENT
// ============================================

class CodeExamples extends Component {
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

        <!-- Content -->
        <div class="max-w-7xl mx-auto px-4 py-8">
          <div class="mb-8">
            <h2 class="text-3xl font-bold text-gray-900 mb-4">Code Examples</h2>
            <p class="text-lg text-gray-600">
              Practical examples showing how to build real-world features with Cringeact.
            </p>
          </div>

          <div class="space-y-12">
            <!-- Example 1: Basic Component -->
            <section class="bg-white rounded-lg shadow-sm p-6">
              <h3 class="text-2xl font-semibold text-gray-900 mb-4">1. Creating a Simple Component</h3>
              <p class="text-gray-600 mb-6">
                The most basic example: creating a component that displays and updates data.
              </p>
              <div class="example-1"></div>
            </section>

            <!-- Example 2: State Management -->
            <section class="bg-white rounded-lg shadow-sm p-6">
              <h3 class="text-2xl font-semibold text-gray-900 mb-4">2. State Management with setState()</h3>
              <p class="text-gray-600 mb-6">
                Learn how to manage component state and trigger re-renders with setState().
              </p>
              <div class="example-2"></div>
            </section>

            <!-- Example 3: Parent-Child Components -->
            <section class="bg-white rounded-lg shadow-sm p-6">
              <h3 class="text-2xl font-semibold text-gray-900 mb-4">3. Composing Components (Parent with Children)</h3>
              <p class="text-gray-600 mb-6">
                Build complex UIs by composing smaller components together.
              </p>
              <div class="example-3"></div>
            </section>

            <!-- Example 4: Event Handling -->
            <section class="bg-white rounded-lg shadow-sm p-6">
              <h3 class="text-2xl font-semibold text-gray-900 mb-4">4. Event Handling and User Interactions</h3>
              <p class="text-gray-600 mb-6">
                Handle user events like clicks, form submissions, and keyboard input.
              </p>
              <div class="example-4"></div>
            </section>

            <!-- Example 5: API Integration -->
            <section class="bg-white rounded-lg shadow-sm p-6">
              <h3 class="text-2xl font-semibold text-gray-900 mb-4">5. API Integration Patterns</h3>
              <p class="text-gray-600 mb-6">
                Fetch data from APIs and update your component state accordingly.
              </p>
              <div class="example-5"></div>
            </section>

            <!-- Example 6: Form Handling -->
            <section class="bg-white rounded-lg shadow-sm p-6">
              <h3 class="text-2xl font-semibold text-gray-900 mb-4">6. Form Handling with Validation</h3>
              <p class="text-gray-600 mb-6">
                Build interactive forms with validation and error handling.
              </p>
              <div class="example-6"></div>
            </section>

            <!-- Example 7: Dynamic Table -->
            <section class="bg-white rounded-lg shadow-sm p-6">
              <h3 class="text-2xl font-semibold text-gray-900 mb-4">7. Table with Dynamic Data</h3>
              <p class="text-gray-600 mb-6">
                Display and manage tabular data with sorting and filtering.
              </p>
              <div class="example-7"></div>
            </section>

            <!-- Example 8: Chart Integration -->
            <section class="bg-white rounded-lg shadow-sm p-6">
              <h3 class="text-2xl font-semibold text-gray-900 mb-4">8. Chart Integration</h3>
              <p class="text-gray-600 mb-6">
                Integrate Chart.js to create dynamic, responsive charts.
              </p>
              <div class="example-8"></div>
            </section>

            <!-- Example 9: Modal & Toast -->
            <section class="bg-white rounded-lg shadow-sm p-6">
              <h3 class="text-2xl font-semibold text-gray-900 mb-4">9. Modal and Toast Notifications</h3>
              <p class="text-gray-600 mb-6">
                Show modal dialogs and toast notifications for user feedback.
              </p>
              <div class="example-9"></div>
            </section>

            <!-- Example 10: Complete Feature -->
            <section class="bg-white rounded-lg shadow-sm p-6">
              <h3 class="text-2xl font-semibold text-gray-900 mb-4">10. Complete Feature: Todo List</h3>
              <p class="text-gray-600 mb-6">
                Putting it all together: a complete feature with CRUD operations.
              </p>
              <div class="example-10"></div>
            </section>
          </div>
        </div>
      </div>
    `;
  }

  onMount() {
    // Example 1: Basic Component
    this.mountExample1();

    // Example 2: State Management
    this.mountExample2();

    // Example 3: Parent-Child Components
    this.mountExample3();

    // Example 4: Event Handling
    this.mountExample4();

    // Example 5: API Integration
    this.mountExample5();

    // Example 6: Form Handling
    this.mountExample6();

    // Example 7: Dynamic Table
    this.mountExample7();

    // Example 8: Chart Integration
    this.mountExample8();

    // Example 9: Modal & Toast
    this.mountExample9();

    // Example 10: Complete Feature
    this.mountExample10();
  }

  mountExample1() {
    const $container = this.$el.find('.example-1');

    const htmlCode = `<div id="greeting"></div>`;

    const jsCode = `import { Component } from '/cringeact/core.js';

class Greeting extends Component {
  build() {
    return \`
      <div class="p-4 bg-blue-50 rounded-lg">
        <h2 class="text-xl font-bold text-blue-900">
          Hello, \${this.props.name || 'World'}!
        </h2>
      </div>
    \`;
  }
}

// Initialize the component
$(document).ready(() => {
  const greeting = new Greeting($('#greeting'), { name: 'Cringeact' });
});`;

    const output = `<div class="p-4 bg-blue-50 rounded-lg">
  <h2 class="text-xl font-bold text-blue-900">
    Hello, Cringeact!
  </h2>
</div>`;

    // Create HTML example
    const htmlExample = new CodeWithOutput($('<div>'), {
      code: htmlCode,
      language: 'html',
      filePath: 'index.html',
      className: 'mb-4'
    });

    // Create JS example
    const jsExample = new CodeWithOutput($('<div>'), {
      code: jsCode,
      language: 'javascript',
      filePath: 'components/Greeting.js',
      output: output,
      isExampleOutput: true,
      className: 'mb-4'
    });

    $container.append(htmlExample.build());
    htmlExample.onMount();

    $container.append(jsExample.build());
    jsExample.onMount();
  }

  mountExample2() {
    const $container = this.$el.find('.example-2');

    const code = `import { Component } from '/cringeact/core.js';

class Counter extends Component {
  constructor($el, props, children = []) {
    super($el, props, children);
    // Initialize state
    this.state = { count: 0 };
  }

  build() {
    return \`
      <div class="p-6 bg-white border border-gray-200 rounded-lg">
        <div class="text-center mb-4">
          <span class="text-4xl font-bold text-blue-600 count-display">
            \${this.state.count || 0}
          </span>
        </div>
        <div class="flex gap-2 justify-center">
          <button data-action="decrement"
                  class="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600">
            - Decrement
          </button>
          <button data-action="increment"
                  class="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600">
            + Increment
          </button>
        </div>
      </div>
    \`;
  }

  render() {
    // Update the count display when state changes
    this.$el.find('.count-display').text(this.state.count);
  }

  onMount() {
    // Bind event handlers
    this.$el.on('click', '[data-action="increment"]', () => {
      this.setState({ count: this.state.count + 1 });
    });

    this.$el.on('click', '[data-action="decrement"]', () => {
      this.setState({ count: this.state.count - 1 });
    });
  }
}`;

    const output = `Initial: count = 0
After clicking "+": count = 1
After clicking "+": count = 2
After clicking "-": count = 1

✓ State updated via setState()
✓ render() called automatically
✓ UI updated to reflect new state`;

    const example = new CodeWithOutput($('<div>'), {
      code: code,
      language: 'javascript',
      filePath: 'components/Counter.js',
      output: output,
      isExampleOutput: true
    });

    $container.append(example.build());
    example.onMount();
  }

  mountExample3() {
    const $container = this.$el.find('.example-3');

    const childCode = `import { Component } from '/cringeact/core.js';

// Child Component
class TaskItem extends Component {
  build() {
    const task = this.props.task;
    return \`
      <div class="p-3 bg-gray-50 rounded border border-gray-200 flex justify-between items-center">
        <span class="\${task.completed ? 'line-through text-gray-500' : 'text-gray-900'}">
          \${task.title}
        </span>
        <button data-action="toggle" data-id="\${task.id}"
                class="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600">
          \${task.completed ? 'Undo' : 'Complete'}
        </button>
      </div>
    \`;
  }
}`;

    const parentCode = `// Parent Component
class TaskList extends Component {
  constructor($el, props, children = []) {
    super($el, props, children);
    this.state = {
      tasks: [
        { id: 1, title: 'Learn Cringeact', completed: false },
        { id: 2, title: 'Build an app', completed: false }
      ]
    };
    this.taskItems = [];
  }

  build() {
    return \`
      <div class="p-6 bg-white border border-gray-200 rounded-lg">
        <h3 class="text-xl font-bold mb-4">My Tasks</h3>
        <div class="task-list space-y-2"></div>
      </div>
    \`;
  }

  render() {
    const $taskList = this.$el.find('.task-list');
    $taskList.empty();

    // Create child components for each task
    this.taskItems = this.state.tasks.map(task => {
      const $taskEl = $('<div>');
      const taskItem = new TaskItem($taskEl, { task });
      $taskList.append($taskEl);
      return taskItem;
    });
  }

  onMount() {
    // Handle toggle from child components
    this.$el.on('click', '[data-action="toggle"]', (e) => {
      const id = parseInt($(e.target).data('id'));
      const tasks = this.state.tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      );
      this.setState({ tasks });
    });
  }
}`;

    const output = `Initial State:
☐ Learn Cringeact    [Complete]
☐ Build an app       [Complete]

After clicking first "Complete":
☑ Learn Cringeact    [Undo]
☐ Build an app       [Complete]

✓ Parent manages state
✓ Children render based on props
✓ Events bubble up to parent`;

    const childExample = new CodeWithOutput($('<div>'), {
      code: childCode,
      language: 'javascript',
      filePath: 'components/TaskItem.js',
      className: 'mb-4'
    });

    const parentExample = new CodeWithOutput($('<div>'), {
      code: parentCode,
      language: 'javascript',
      filePath: 'components/TaskList.js',
      output: output,
      isExampleOutput: true
    });

    $container.append(childExample.build());
    childExample.onMount();

    $container.append(parentExample.build());
    parentExample.onMount();
  }

  mountExample4() {
    const $container = this.$el.find('.example-4');

    const code = `import { Component } from '/cringeact/core.js';

class EventDemo extends Component {
  constructor($el, props, children = []) {
    super($el, props, children);
    this.state = { message: '', keyCount: 0 };
  }

  build() {
    return \`
      <div class="p-6 bg-white border border-gray-200 rounded-lg">
        <div class="mb-4">
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Type something:
          </label>
          <input type="text"
                 class="text-input w-full px-3 py-2 border border-gray-300 rounded"
                 placeholder="Start typing..." />
        </div>

        <div class="output p-4 bg-gray-50 rounded">
          <p class="text-sm text-gray-600">Message: <span class="message-text font-mono"></span></p>
          <p class="text-sm text-gray-600">Keys pressed: <span class="key-count font-mono"></span></p>
        </div>

        <button data-action="clear"
                class="mt-4 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600">
          Clear
        </button>
      </div>
    \`;
  }

  render() {
    this.$el.find('.message-text').text(this.state.message);
    this.$el.find('.key-count').text(this.state.keyCount);
  }

  onMount() {
    // Input event
    this.$el.on('input', '.text-input', (e) => {
      this.setState({
        message: $(e.target).val(),
        keyCount: this.state.keyCount + 1
      });
    });

    // Click event
    this.$el.on('click', '[data-action="clear"]', () => {
      this.$el.find('.text-input').val('');
      this.setState({ message: '', keyCount: 0 });
    });

    // Keyboard event
    this.$el.on('keydown', '.text-input', (e) => {
      if (e.key === 'Enter') {
        alert(\`You entered: \${this.state.message}\`);
      }
    });
  }
}`;

    const output = `User types "Hello":
Message: Hello
Keys pressed: 5

User clicks [Clear]:
Message:
Keys pressed: 0

User types "Hi" and presses Enter:
→ Alert: "You entered: Hi"

✓ Input events captured
✓ Click events handled
✓ Keyboard events detected`;

    const example = new CodeWithOutput($('<div>'), {
      code: code,
      language: 'javascript',
      filePath: 'components/EventDemo.js',
      output: output,
      isExampleOutput: true
    });

    $container.append(example.build());
    example.onMount();
  }

  mountExample5() {
    const $container = this.$el.find('.example-5');

    const code = `import { Component } from '/cringeact/core.js';

class UserList extends Component {
  constructor($el, props, children = []) {
    super($el, props, children);
    this.state = { users: [], loading: false, error: null };
  }

  build() {
    return \`
      <div class="p-6 bg-white border border-gray-200 rounded-lg">
        <h3 class="text-xl font-bold mb-4">Users</h3>

        <div class="loading hidden">
          <div class="animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full"></div>
        </div>

        <div class="error hidden text-red-600"></div>

        <div class="user-list space-y-2"></div>

        <button data-action="load"
                class="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
          Load Users
        </button>
      </div>
    \`;
  }

  render() {
    // Show/hide loading
    this.$el.find('.loading').toggleClass('hidden', !this.state.loading);

    // Show/hide error
    if (this.state.error) {
      this.$el.find('.error').text(this.state.error).removeClass('hidden');
    } else {
      this.$el.find('.error').addClass('hidden');
    }

    // Render users
    const $list = this.$el.find('.user-list');
    $list.empty();
    this.state.users.forEach(user => {
      $list.append(\`
        <div class="p-3 bg-gray-50 rounded border border-gray-200">
          <div class="font-medium">\${user.name}</div>
          <div class="text-sm text-gray-500">\${user.email}</div>
        </div>
      \`);
    });
  }

  onMount() {
    this.$el.on('click', '[data-action="load"]', () => {
      this.loadUsers();
    });
  }

  async loadUsers() {
    try {
      this.setState({ loading: true, error: null });

      const response = await fetch('/api/users');
      if (!response.ok) throw new Error('Failed to load users');

      const users = await response.json();
      this.setState({ loading: false, users });
    } catch (error) {
      this.setState({ loading: false, error: error.message });
    }
  }
}`;

    const output = `User clicks [Load Users]:

→ setState({ loading: true })
→ fetch('/api/users')
→ Response: 200 OK

[
  { "id": 1, "name": "John Doe", "email": "john@example.com" },
  { "id": 2, "name": "Jane Smith", "email": "jane@example.com" }
]

→ setState({ loading: false, users: [...] })

UI Updates:
┌─────────────────────────────┐
│ John Doe                    │
│ john@example.com            │
├─────────────────────────────┤
│ Jane Smith                  │
│ jane@example.com            │
└─────────────────────────────┘

✓ Loading state managed
✓ Error handling implemented
✓ Data fetched and displayed`;

    const example = new CodeWithOutput($('<div>'), {
      code: code,
      language: 'javascript',
      filePath: 'components/UserList.js',
      output: output,
      isExampleOutput: true
    });

    $container.append(example.build());
    example.onMount();
  }

  mountExample6() {
    const $container = this.$el.find('.example-6');

    const code = `import { Component } from '/cringeact/core.js';

class LoginForm extends Component {
  constructor($el, props, children = []) {
    super($el, props, children);
    this.state = {
      email: '',
      password: '',
      errors: {},
      submitting: false
    };
  }

  build() {
    return \`
      <div class="p-6 bg-white border border-gray-200 rounded-lg max-w-md">
        <h3 class="text-xl font-bold mb-4">Login</h3>

        <form class="login-form space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input type="email" name="email"
                   class="w-full px-3 py-2 border border-gray-300 rounded"
                   placeholder="your@email.com" />
            <p class="error-email text-sm text-red-600 mt-1 hidden"></p>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input type="password" name="password"
                   class="w-full px-3 py-2 border border-gray-300 rounded"
                   placeholder="••••••••" />
            <p class="error-password text-sm text-red-600 mt-1 hidden"></p>
          </div>

          <button type="submit"
                  class="w-full px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:bg-gray-300">
            <span class="submit-text">Login</span>
          </button>
        </form>
      </div>
    \`;
  }

  render() {
    // Show/hide errors
    Object.keys(this.state.errors).forEach(field => {
      const $error = this.$el.find(\`.error-\${field}\`);
      if (this.state.errors[field]) {
        $error.text(this.state.errors[field]).removeClass('hidden');
      } else {
        $error.addClass('hidden');
      }
    });

    // Disable button when submitting
    this.$el.find('button[type="submit"]').prop('disabled', this.state.submitting);
    this.$el.find('.submit-text').text(this.state.submitting ? 'Logging in...' : 'Login');
  }

  onMount() {
    this.$el.on('submit', '.login-form', (e) => {
      e.preventDefault();
      this.handleSubmit();
    });
  }

  validate() {
    const errors = {};

    if (!this.state.email) {
      errors.email = 'Email is required';
    } else if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(this.state.email)) {
      errors.email = 'Invalid email format';
    }

    if (!this.state.password) {
      errors.password = 'Password is required';
    } else if (this.state.password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
    }

    return errors;
  }

  async handleSubmit() {
    // Get form values
    const email = this.$el.find('input[name="email"]').val();
    const password = this.$el.find('input[name="password"]').val();

    this.setState({ email, password, errors: {} });

    // Validate
    const errors = this.validate();
    if (Object.keys(errors).length > 0) {
      this.setState({ errors });
      return;
    }

    // Submit
    try {
      this.setState({ submitting: true });

      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      if (!response.ok) throw new Error('Login failed');

      const data = await response.json();
      console.log('Login successful:', data);

      this.setState({ submitting: false });
    } catch (error) {
      this.setState({
        submitting: false,
        errors: { email: 'Login failed. Please try again.' }
      });
    }
  }
}`;

    const output = `User enters invalid email "invalid":
→ Error: "Invalid email format"

User enters short password "12345":
→ Error: "Password must be at least 6 characters"

User enters valid credentials:
→ setState({ submitting: true })
→ POST /api/login
→ Response: { "token": "eyJ0...", "user": {...} }
→ Console: "Login successful"
→ setState({ submitting: false })

✓ Client-side validation
✓ Error messages displayed
✓ Loading state during submission
✓ API integration with error handling`;

    const example = new CodeWithOutput($('<div>'), {
      code: code,
      language: 'javascript',
      filePath: 'components/LoginForm.js',
      output: output,
      isExampleOutput: true
    });

    $container.append(example.build());
    example.onMount();
  }

  mountExample7() {
    const $container = this.$el.find('.example-7');

    const code = `import { Component } from '/cringeact/core.js';
import { Table } from '/cringeact/index.js';

class ProductTable extends Component {
  constructor($el, props, children = []) {
    super($el, props, children);

    this.state = {
      products: [
        { id: 1, name: 'Laptop', price: 999, stock: 5 },
        { id: 2, name: 'Mouse', price: 29, stock: 15 },
        { id: 3, name: 'Keyboard', price: 79, stock: 8 }
      ],
      sortBy: null,
      sortOrder: 'asc'
    };

    this.table = new Table(this.$el.find('.product-table'), {
      columns: [
        { key: 'id', label: 'ID' },
        { key: 'name', label: 'Product' },
        { key: 'price', label: 'Price', render: (val) => \`$\${val}\` },
        { key: 'stock', label: 'Stock' }
      ],
      title: 'Products'
    });
  }

  build() {
    return \`
      <div class="p-6 bg-white border border-gray-200 rounded-lg">
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-xl font-bold">Product Inventory</h3>
          <div class="flex gap-2">
            <button data-action="sort" data-field="name"
                    class="px-3 py-1 bg-gray-100 rounded hover:bg-gray-200">
              Sort by Name
            </button>
            <button data-action="sort" data-field="price"
                    class="px-3 py-1 bg-gray-100 rounded hover:bg-gray-200">
              Sort by Price
            </button>
          </div>
        </div>

        <div class="product-table"></div>
      </div>
    \`;
  }

  render() {
    const sorted = [...this.state.products].sort((a, b) => {
      if (!this.state.sortBy) return 0;

      const aVal = a[this.state.sortBy];
      const bVal = b[this.state.sortBy];

      if (this.state.sortOrder === 'asc') {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });

    this.table.setState({ data: sorted });
  }

  onMount() {
    this.$el.on('click', '[data-action="sort"]', (e) => {
      const field = $(e.target).data('field');
      const order = this.state.sortBy === field && this.state.sortOrder === 'asc'
        ? 'desc' : 'asc';

      this.setState({ sortBy: field, sortOrder: order });
    });
  }
}`;

    const output = `Initial State:
┌────┬──────────┬────────┬───────┐
│ ID │ Product  │ Price  │ Stock │
├────┼──────────┼────────┼───────┤
│ 1  │ Laptop   │ $999   │ 5     │
│ 2  │ Mouse    │ $29    │ 15    │
│ 3  │ Keyboard │ $79    │ 8     │
└────┴──────────┴────────┴───────┘

After clicking "Sort by Name":
┌────┬──────────┬────────┬───────┐
│ 3  │ Keyboard │ $79    │ 8     │
│ 1  │ Laptop   │ $999   │ 5     │
│ 2  │ Mouse    │ $29    │ 15    │
└────┴──────────┴────────┴───────┘

After clicking "Sort by Price":
┌────┬──────────┬────────┬───────┐
│ 2  │ Mouse    │ $29    │ 15    │
│ 3  │ Keyboard │ $79    │ 8     │
│ 1  │ Laptop   │ $999   │ 5     │
└────┴──────────┴────────┴───────┘

✓ Table component reused
✓ Custom column rendering
✓ Sorting logic implemented`;

    const example = new CodeWithOutput($('<div>'), {
      code: code,
      language: 'javascript',
      filePath: 'components/ProductTable.js',
      output: output,
      isExampleOutput: true
    });

    $container.append(example.build());
    example.onMount();
  }

  mountExample8() {
    const $container = this.$el.find('.example-8');

    const code = `import { Component } from '/cringeact/core.js';
import { LineChart } from '/cringeact/index.js';

class SalesChart extends Component {
  constructor($el, props, children = []) {
    super($el, props, children);

    this.state = {
      period: 'week',
      data: []
    };

    this.chart = new LineChart(this.$el.find('.sales-chart'), {
      title: 'Sales Overview'
    });
  }

  build() {
    return \`
      <div class="p-6 bg-white border border-gray-200 rounded-lg">
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-xl font-bold">Sales Analytics</h3>
          <select data-action="change-period"
                  class="px-3 py-2 border border-gray-300 rounded">
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="year">This Year</option>
          </select>
        </div>

        <div class="sales-chart"></div>
      </div>
    \`;
  }

  render() {
    this.chart.setState({ data: this.state.data });
  }

  onMount() {
    // Load initial data
    this.loadData();

    // Handle period change
    this.$el.on('change', '[data-action="change-period"]', (e) => {
      const period = $(e.target).val();
      this.setState({ period });
      this.loadData();
    });
  }

  async loadData() {
    try {
      const response = await fetch(\`/api/sales?period=\${this.state.period}\`);
      const data = await response.json();

      // Transform API data to chart format
      const chartData = {
        labels: data.map(d => d.date),
        datasets: [{
          label: 'Sales',
          data: data.map(d => d.amount),
          borderColor: 'rgb(59, 130, 246)',
          backgroundColor: 'rgba(59, 130, 246, 0.1)'
        }]
      };

      this.setState({ data: chartData });
    } catch (error) {
      console.error('Failed to load sales data:', error);
    }
  }
}`;

    const output = `GET /api/sales?period=week
→ Response:
[
  { "date": "Mon", "amount": 1200 },
  { "date": "Tue", "amount": 1500 },
  { "date": "Wed", "amount": 1800 },
  ...
]

→ Transform to Chart.js format:
{
  labels: ["Mon", "Tue", "Wed", ...],
  datasets: [{
    label: "Sales",
    data: [1200, 1500, 1800, ...],
    borderColor: "rgb(59, 130, 246)",
    ...
  }]
}

→ chart.setState({ data: {...} })
→ Chart.js renders line chart

User selects "This Month":
→ GET /api/sales?period=month
→ Chart updates with new data

✓ Chart.js integrated
✓ Dynamic data loading
✓ Interactive controls`;

    const example = new CodeWithOutput($('<div>'), {
      code: code,
      language: 'javascript',
      filePath: 'components/SalesChart.js',
      output: output,
      isExampleOutput: true
    });

    $container.append(example.build());
    example.onMount();
  }

  mountExample9() {
    const $container = this.$el.find('.example-9');

    const code = `import { Component } from '/cringeact/core.js';
import { Modal, Toast } from '/cringeact/index.js';

class NotificationDemo extends Component {
  constructor($el, props, children = []) {
    super($el, props, children);

    // Create modal and toast components
    this.modal = new Modal($('body'), {
      title: 'Confirm Action',
      onConfirm: () => this.handleConfirm()
    });

    this.toast = new Toast($('body'), {});
  }

  build() {
    return \`
      <div class="p-6 bg-white border border-gray-200 rounded-lg">
        <h3 class="text-xl font-bold mb-4">Notifications</h3>

        <div class="space-y-2">
          <button data-action="show-modal"
                  class="w-full px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
            Show Modal
          </button>

          <button data-action="show-success"
                  class="w-full px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600">
            Show Success Toast
          </button>

          <button data-action="show-error"
                  class="w-full px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600">
            Show Error Toast
          </button>
        </div>
      </div>
    \`;
  }

  onMount() {
    this.$el.on('click', '[data-action="show-modal"]', () => {
      this.modal.setState({
        isOpen: true,
        message: 'Are you sure you want to proceed with this action?'
      });
    });

    this.$el.on('click', '[data-action="show-success"]', () => {
      this.toast.show('Operation completed successfully!', 'success');
    });

    this.$el.on('click', '[data-action="show-error"]', () => {
      this.toast.show('An error occurred. Please try again.', 'error');
    });
  }

  handleConfirm() {
    console.log('User confirmed the action');
    this.toast.show('Action confirmed!', 'success');
  }
}`;

    const output = `User clicks "Show Modal":
→ modal.setState({ isOpen: true, message: "..." })

Modal appears:
┌─────────────────────────────────┐
│ Confirm Action              [×] │
├─────────────────────────────────┤
│ Are you sure you want to        │
│ proceed with this action?       │
│                                 │
│     [Cancel]    [Confirm]       │
└─────────────────────────────────┘

User clicks "Confirm":
→ handleConfirm() called
→ toast.show("Action confirmed!", "success")

Toast appears (auto-dismisses after 3s):
┌─────────────────────────────────┐
│ ✓ Action confirmed!             │
└─────────────────────────────────┘

✓ Modal overlay displayed
✓ Toast notifications shown
✓ User feedback provided`;

    const example = new CodeWithOutput($('<div>'), {
      code: code,
      language: 'javascript',
      filePath: 'components/NotificationDemo.js',
      output: output,
      isExampleOutput: true
    });

    $container.append(example.build());
    example.onMount();
  }

  mountExample10() {
    const $container = this.$el.find('.example-10');

    const code = `import { Component } from '/cringeact/core.js';
import { Toast } from '/cringeact/index.js';

class TodoApp extends Component {
  constructor($el, props, children = []) {
    super($el, props, children);

    this.state = {
      todos: [],
      newTodo: '',
      loading: false
    };

    this.toast = new Toast($('body'), {});
  }

  build() {
    return \`
      <div class="max-w-2xl mx-auto p-6 bg-white border border-gray-200 rounded-lg">
        <h2 class="text-2xl font-bold mb-6">Todo List</h2>

        <!-- Add Todo Form -->
        <div class="flex gap-2 mb-6">
          <input type="text"
                 class="new-todo-input flex-1 px-4 py-2 border border-gray-300 rounded"
                 placeholder="What needs to be done?" />
          <button data-action="add"
                  class="px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
            Add
          </button>
        </div>

        <!-- Todo List -->
        <div class="todo-list space-y-2"></div>

        <!-- Empty State -->
        <div class="empty-state text-center py-8 text-gray-500 hidden">
          No todos yet. Add one above!
        </div>
      </div>
    \`;
  }

  render() {
    const $list = this.$el.find('.todo-list');
    $list.empty();

    if (this.state.todos.length === 0) {
      this.$el.find('.empty-state').removeClass('hidden');
      return;
    }

    this.$el.find('.empty-state').addClass('hidden');

    this.state.todos.forEach(todo => {
      $list.append(\`
        <div class="flex items-center gap-3 p-3 bg-gray-50 rounded border border-gray-200">
          <input type="checkbox"
                 data-action="toggle"
                 data-id="\${todo.id}"
                 \${todo.completed ? 'checked' : ''}
                 class="h-5 w-5" />
          <span class="flex-1 \${todo.completed ? 'line-through text-gray-500' : 'text-gray-900'}">
            \${todo.title}
          </span>
          <button data-action="delete"
                  data-id="\${todo.id}"
                  class="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600">
            Delete
          </button>
        </div>
      \`);
    });
  }

  onMount() {
    // Load todos
    this.loadTodos();

    // Add todo
    this.$el.on('click', '[data-action="add"]', () => {
      this.addTodo();
    });

    this.$el.on('keypress', '.new-todo-input', (e) => {
      if (e.key === 'Enter') this.addTodo();
    });

    // Toggle todo
    this.$el.on('change', '[data-action="toggle"]', (e) => {
      const id = parseInt($(e.target).data('id'));
      this.toggleTodo(id);
    });

    // Delete todo
    this.$el.on('click', '[data-action="delete"]', (e) => {
      const id = parseInt($(e.target).data('id'));
      this.deleteTodo(id);
    });
  }

  async loadTodos() {
    try {
      this.setState({ loading: true });
      const response = await fetch('/api/todos');
      const todos = await response.json();
      this.setState({ loading: false, todos });
    } catch (error) {
      this.setState({ loading: false });
      this.toast.show('Failed to load todos', 'error');
    }
  }

  async addTodo() {
    const title = this.$el.find('.new-todo-input').val().trim();
    if (!title) return;

    try {
      const response = await fetch('/api/todos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, completed: false })
      });

      const newTodo = await response.json();
      this.setState({ todos: [...this.state.todos, newTodo] });
      this.$el.find('.new-todo-input').val('');
      this.toast.show('Todo added!', 'success');
    } catch (error) {
      this.toast.show('Failed to add todo', 'error');
    }
  }

  async toggleTodo(id) {
    const todo = this.state.todos.find(t => t.id === id);
    if (!todo) return;

    try {
      await fetch(\`/api/todos/\${id}\`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !todo.completed })
      });

      const todos = this.state.todos.map(t =>
        t.id === id ? { ...t, completed: !t.completed } : t
      );
      this.setState({ todos });
    } catch (error) {
      this.toast.show('Failed to update todo', 'error');
    }
  }

  async deleteTodo(id) {
    try {
      await fetch(\`/api/todos/\${id}\`, { method: 'DELETE' });

      const todos = this.state.todos.filter(t => t.id !== id);
      this.setState({ todos });
      this.toast.show('Todo deleted', 'success');
    } catch (error) {
      this.toast.show('Failed to delete todo', 'error');
    }
  }
}`;

    const output = `App loads:
→ GET /api/todos
→ Response: []
→ UI: "No todos yet. Add one above!"

User types "Learn Cringeact" and clicks Add:
→ POST /api/todos { title: "Learn Cringeact", completed: false }
→ Response: { id: 1, title: "Learn Cringeact", completed: false }
→ setState({ todos: [...] })
→ Toast: "Todo added!"

UI Updates:
┌─────────────────────────────────────────┐
│ ☐ Learn Cringeact          [Delete]    │
└─────────────────────────────────────────┘

User checks the checkbox:
→ PATCH /api/todos/1 { completed: true }
→ setState({ todos: [...] })

┌─────────────────────────────────────────┐
│ ☑ Learn Cringeact          [Delete]    │
└─────────────────────────────────────────┘

User clicks Delete:
→ DELETE /api/todos/1
→ setState({ todos: [] })
→ Toast: "Todo deleted"
→ UI: "No todos yet. Add one above!"

✓ Full CRUD operations
✓ Optimistic UI updates
✓ Error handling with toast
✓ Loading states managed`;

    const example = new CodeWithOutput($('<div>'), {
      code: code,
      language: 'javascript',
      filePath: 'components/TodoApp.js',
      output: output,
      isExampleOutput: true
    });

    $container.append(example.build());
    example.onMount();
  }
}

// ============================================
// PAGE INITIALIZATION
// ============================================

$(document).ready(() => {
  const $app = $('#app');
  const codeExamples = new CodeExamples($app, {}, []);
});

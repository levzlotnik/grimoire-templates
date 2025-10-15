import { Component } from '/cringeact/core.js';
import { Input, TextArea, Select, Checkbox, Button } from '/cringeact/index.js';

/**
 * @typedef {Object} FormData
 * @property {string} name
 * @property {string} email
 * @property {string} password
 * @property {string} age
 * @property {string} category
 * @property {string} plan
 * @property {string} message
 * @property {boolean} newsletter
 * @property {boolean} terms
 */

/**
 * Forms Showcase Component
 * Demonstrates all form components with validation and state management
 */
export class FormsShowcase extends Component {
  constructor($el, props, children = []) {
    super($el, props, children);

    // Form state
    this.formData = {
      name: '',
      email: '',
      password: '',
      age: '',
      category: '',
      plan: 'basic',
      message: '',
      newsletter: false,
      terms: false
    };

    this.errors = {};
    this.submitted = false;
    this.showPassword = false;

    // Initialize child components after build() runs
    this.initializeComponents();
  }

  initializeComponents() {
    // Text Input components
    this.nameInput = new Input(this.$el.find('.input-name'), {
      type: 'text',
      label: 'Name',
      placeholder: 'Enter your name',
      required: true
    });

    this.emailInput = new Input(this.$el.find('.input-email'), {
      type: 'email',
      label: 'Email',
      placeholder: 'you@example.com',
      required: true
    });

    this.passwordInput = new Input(this.$el.find('.input-password'), {
      type: 'password',
      label: 'Password',
      placeholder: 'Enter your password',
      required: true
    });

    this.ageInput = new Input(this.$el.find('.input-age'), {
      type: 'number',
      label: 'Age',
      placeholder: 'Enter your age'
    });

    this.disabledInput = new Input(this.$el.find('.input-disabled'), {
      type: 'text',
      label: 'Disabled Input',
      placeholder: 'This input is disabled'
    });

    // Select component
    this.categorySelect = new Select(this.$el.find('.select-category'), {
      label: 'Category',
      placeholder: 'Select a category',
      required: true,
      options: [
        { value: 'technology', label: 'Technology' },
        { value: 'design', label: 'Design' },
        { value: 'business', label: 'Business' },
        { value: 'marketing', label: 'Marketing' }
      ]
    });

    // TextArea component
    this.messageTextarea = new TextArea(this.$el.find('.textarea-message'), {
      label: 'Message',
      placeholder: 'Enter your message',
      rows: 4,
      required: true
    });

    // Checkbox components
    this.newsletterCheckbox = new Checkbox(this.$el.find('.checkbox-newsletter'), {
      label: 'Subscribe to newsletter'
    });

    this.termsCheckbox = new Checkbox(this.$el.find('.checkbox-terms'), {
      label: 'I agree to the terms and conditions'
    });

    // Submit button
    this.submitButton = new Button(this.$el.find('.btn-submit'), {
      label: 'Submit Form',
      variant: 'primary',
      size: 'md'
    });

    // Reset button
    this.resetButton = new Button(this.$el.find('.btn-reset'), {
      label: 'Reset',
      variant: 'secondary',
      size: 'md'
    });

    // Add change listeners
    this.nameInput.addChangeListener((value) => {
      this.formData.name = value;
      this.validateField('name', value);
    });

    this.emailInput.addChangeListener((value) => {
      this.formData.email = value;
      this.validateField('email', value);
    });

    this.passwordInput.addChangeListener((value) => {
      this.formData.password = value;
      this.validateField('password', value);
    });

    this.ageInput.addChangeListener((value) => {
      this.formData.age = value;
    });

    this.categorySelect.addChangeListener((value) => {
      this.formData.category = value;
      this.validateField('category', value);
    });

    this.messageTextarea.addChangeListener((value) => {
      this.formData.message = value;
      this.validateField('message', value);
    });

    this.newsletterCheckbox.addChangeListener((checked) => {
      this.formData.newsletter = checked;
    });

    this.termsCheckbox.addChangeListener((checked) => {
      this.formData.terms = checked;
      this.validateField('terms', checked);
    });

    this.submitButton.addClickListener(() => {
      this.handleSubmit();
    });

    this.resetButton.addClickListener(() => {
      this.handleReset();
    });
  }

  build() {
    return `
      <div class="space-y-8">
        <!-- Header -->
        <div class="mb-8">
          <h2 class="text-3xl font-bold text-gray-900 mb-2">Forms Showcase</h2>
          <p class="text-gray-600">Demonstrating form components with validation and state management</p>
        </div>

        <!-- Text Inputs Section -->
        <section class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 class="text-xl font-semibold text-gray-900 mb-4">Text Inputs</h3>
          <p class="text-sm text-gray-600 mb-6">Various input types including text, email, password, and number</p>

          <div class="space-y-4 max-w-md">
            <div class="input-name"></div>
            <div class="error-name text-red-500 text-sm hidden"></div>

            <div class="input-email"></div>
            <div class="error-email text-red-500 text-sm hidden"></div>

            <div class="input-password"></div>
            <div class="error-password text-red-500 text-sm hidden"></div>
            <button
              class="btn-toggle-password text-sm text-blue-600 hover:text-blue-700"
            >
              Toggle Password Visibility
            </button>

            <div class="input-age"></div>

            <div class="input-disabled"></div>
          </div>

          <div class="mt-6 p-4 bg-gray-50 rounded-md">
            <h4 class="text-sm font-semibold text-gray-700 mb-2">Usage Example:</h4>
            <pre class="text-xs text-gray-600 overflow-x-auto"><code>const input = new Input($el, {
  type: 'email',
  label: 'Email',
  placeholder: 'you@example.com',
  required: true
});

input.addChangeListener((value) => {
  console.log('Value changed:', value);
});</code></pre>
          </div>
        </section>

        <!-- Select Dropdown Section -->
        <section class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 class="text-xl font-semibold text-gray-900 mb-4">Select Dropdown</h3>
          <p class="text-sm text-gray-600 mb-6">Dropdown select component with options</p>

          <div class="max-w-md">
            <div class="select-category"></div>
            <div class="error-category text-red-500 text-sm hidden mt-1"></div>
          </div>

          <div class="mt-6 p-4 bg-gray-50 rounded-md">
            <h4 class="text-sm font-semibold text-gray-700 mb-2">Usage Example:</h4>
            <pre class="text-xs text-gray-600 overflow-x-auto"><code>const select = new Select($el, {
  label: 'Category',
  placeholder: 'Select a category',
  required: true,
  options: [
    { value: 'tech', label: 'Technology' },
    { value: 'design', label: 'Design' }
  ]
});</code></pre>
          </div>
        </section>

        <!-- Radio Buttons Section -->
        <section class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 class="text-xl font-semibold text-gray-900 mb-4">Radio Buttons</h3>
          <p class="text-sm text-gray-600 mb-6">Radio button groups for single selection</p>

          <div class="space-y-3">
            <h4 class="text-sm font-medium text-gray-700">Select a Plan</h4>
            <div class="space-y-2">
              <label class="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="plan"
                  value="basic"
                  class="radio-plan h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                  checked
                />
                <span class="ml-2 text-sm text-gray-900">Basic Plan - Free</span>
              </label>
              <label class="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="plan"
                  value="premium"
                  class="radio-plan h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                />
                <span class="ml-2 text-sm text-gray-900">Premium Plan - $9/month</span>
              </label>
              <label class="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="plan"
                  value="enterprise"
                  class="radio-plan h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                />
                <span class="ml-2 text-sm text-gray-900">Enterprise Plan - $49/month</span>
              </label>
            </div>
            <div class="selected-plan text-sm text-gray-600 mt-2">Selected: <span class="font-medium">Basic Plan</span></div>
          </div>

          <div class="mt-6 p-4 bg-gray-50 rounded-md">
            <h4 class="text-sm font-semibold text-gray-700 mb-2">Usage Example:</h4>
            <pre class="text-xs text-gray-600 overflow-x-auto"><code>&lt;input
  type="radio"
  name="plan"
  value="basic"
  class="h-4 w-4 text-blue-600"
/&gt;</code></pre>
          </div>
        </section>

        <!-- Checkboxes Section -->
        <section class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 class="text-xl font-semibold text-gray-900 mb-4">Checkboxes</h3>
          <p class="text-sm text-gray-600 mb-6">Checkbox components for multiple selections</p>

          <div class="space-y-3">
            <div class="checkbox-newsletter"></div>
            <div class="checkbox-terms"></div>
            <div class="error-terms text-red-500 text-sm hidden"></div>
          </div>

          <div class="mt-6 p-4 bg-gray-50 rounded-md">
            <h4 class="text-sm font-semibold text-gray-700 mb-2">Usage Example:</h4>
            <pre class="text-xs text-gray-600 overflow-x-auto"><code>const checkbox = new Checkbox($el, {
  label: 'Subscribe to newsletter',
  checked: false
});

checkbox.addChangeListener((checked) => {
  console.log('Checked:', checked);
});</code></pre>
          </div>
        </section>

        <!-- TextArea Section -->
        <section class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 class="text-xl font-semibold text-gray-900 mb-4">TextArea</h3>
          <p class="text-sm text-gray-600 mb-6">Multi-line text input component</p>

          <div class="max-w-md">
            <div class="textarea-message"></div>
            <div class="error-message text-red-500 text-sm hidden mt-1"></div>
          </div>

          <div class="mt-6 p-4 bg-gray-50 rounded-md">
            <h4 class="text-sm font-semibold text-gray-700 mb-2">Usage Example:</h4>
            <pre class="text-xs text-gray-600 overflow-x-auto"><code>const textarea = new TextArea($el, {
  label: 'Message',
  placeholder: 'Enter your message',
  rows: 4,
  required: true
});</code></pre>
          </div>
        </section>

        <!-- Complete Form Example -->
        <section class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 class="text-xl font-semibold text-gray-900 mb-4">Complete Form Example</h3>
          <p class="text-sm text-gray-600 mb-6">Full form with validation and submission handling</p>

          <div class="form-actions flex gap-3">
            <div class="btn-submit"></div>
            <div class="btn-reset"></div>
          </div>

          <!-- Validation Messages -->
          <div class="validation-summary hidden mt-4 p-4 bg-red-50 border border-red-200 rounded-md">
            <h4 class="text-sm font-semibold text-red-800 mb-2">Please fix the following errors:</h4>
            <ul class="validation-errors list-disc list-inside text-sm text-red-600"></ul>
          </div>

          <!-- Success Message -->
          <div class="success-message hidden mt-4 p-4 bg-green-50 border border-green-200 rounded-md">
            <h4 class="text-sm font-semibold text-green-800 mb-2">Form Submitted Successfully!</h4>
            <div class="submitted-data text-sm text-gray-700"></div>
          </div>
        </section>

        <!-- Form State Display -->
        <section class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 class="text-xl font-semibold text-gray-900 mb-4">Current Form State</h3>
          <p class="text-sm text-gray-600 mb-4">Live view of form data as you type</p>

          <div class="form-state-display p-4 bg-gray-50 rounded-md">
            <pre class="text-xs text-gray-700 overflow-x-auto"><code class="form-state-json">{}</code></pre>
          </div>
        </section>
      </div>
    `;
  }

  onMount() {
    // Disable the disabled input
    this.$el.find('.input-disabled input').prop('disabled', true);
    this.$el.find('.input-disabled input').addClass('bg-gray-100 text-gray-500 cursor-not-allowed');

    // Password toggle
    this.$el.on('click', '.btn-toggle-password', () => {
      this.showPassword = !this.showPassword;
      const passwordField = this.$el.find('.input-password input');
      passwordField.attr('type', this.showPassword ? 'text' : 'password');
      this.$el.find('.btn-toggle-password').text(
        this.showPassword ? 'Hide Password' : 'Show Password'
      );
    });

    // Radio button handling
    this.$el.on('change', '.radio-plan', (e) => {
      this.formData.plan = $(e.target).val();
      const planLabel = $(e.target).parent().text().trim();
      this.$el.find('.selected-plan span').text(planLabel);
      this.updateFormState();
    });

    // Initial form state display
    this.updateFormState();
  }

  render() {
    // Update form state display
    this.updateFormState();
  }

  /**
   * Validate a single field
   */
  validateField(field, value) {
    const errorEl = this.$el.find(`.error-${field}`);

    switch (field) {
      case 'name':
        if (!value || value.trim().length < 2) {
          this.errors.name = 'Name must be at least 2 characters';
          errorEl.text(this.errors.name).removeClass('hidden');
        } else {
          delete this.errors.name;
          errorEl.addClass('hidden');
        }
        break;

      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!value || !emailRegex.test(value)) {
          this.errors.email = 'Please enter a valid email address';
          errorEl.text(this.errors.email).removeClass('hidden');
        } else {
          delete this.errors.email;
          errorEl.addClass('hidden');
        }
        break;

      case 'password':
        if (!value || value.length < 6) {
          this.errors.password = 'Password must be at least 6 characters';
          errorEl.text(this.errors.password).removeClass('hidden');
        } else {
          delete this.errors.password;
          errorEl.addClass('hidden');
        }
        break;

      case 'category':
        if (!value) {
          this.errors.category = 'Please select a category';
          errorEl.text(this.errors.category).removeClass('hidden');
        } else {
          delete this.errors.category;
          errorEl.addClass('hidden');
        }
        break;

      case 'message':
        if (!value || value.trim().length < 10) {
          this.errors.message = 'Message must be at least 10 characters';
          errorEl.text(this.errors.message).removeClass('hidden');
        } else {
          delete this.errors.message;
          errorEl.addClass('hidden');
        }
        break;

      case 'terms':
        if (!value) {
          this.errors.terms = 'You must agree to the terms and conditions';
          errorEl.text(this.errors.terms).removeClass('hidden');
        } else {
          delete this.errors.terms;
          errorEl.addClass('hidden');
        }
        break;
    }

    this.updateFormState();
  }

  /**
   * Validate all form fields
   */
  validateForm() {
    this.validateField('name', this.formData.name);
    this.validateField('email', this.formData.email);
    this.validateField('password', this.formData.password);
    this.validateField('category', this.formData.category);
    this.validateField('message', this.formData.message);
    this.validateField('terms', this.formData.terms);

    return Object.keys(this.errors).length === 0;
  }

  /**
   * Handle form submission
   */
  handleSubmit() {
    const isValid = this.validateForm();

    if (!isValid) {
      // Show validation summary
      const $summary = this.$el.find('.validation-summary');
      const $errorsList = this.$el.find('.validation-errors');

      $errorsList.empty();
      Object.values(this.errors).forEach(error => {
        $errorsList.append(`<li>${error}</li>`);
      });

      $summary.removeClass('hidden');
      this.$el.find('.success-message').addClass('hidden');

      // Scroll to validation summary
      $summary[0].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else {
      // Hide validation summary and show success
      this.$el.find('.validation-summary').addClass('hidden');

      const $success = this.$el.find('.success-message');
      const $submittedData = this.$el.find('.submitted-data');

      $submittedData.html(`
        <ul class="space-y-1">
          <li><strong>Name:</strong> ${this.formData.name}</li>
          <li><strong>Email:</strong> ${this.formData.email}</li>
          <li><strong>Password:</strong> ${'*'.repeat(this.formData.password.length)}</li>
          ${this.formData.age ? `<li><strong>Age:</strong> ${this.formData.age}</li>` : ''}
          <li><strong>Category:</strong> ${this.formData.category}</li>
          <li><strong>Plan:</strong> ${this.formData.plan}</li>
          <li><strong>Message:</strong> ${this.formData.message}</li>
          <li><strong>Newsletter:</strong> ${this.formData.newsletter ? 'Yes' : 'No'}</li>
          <li><strong>Terms Accepted:</strong> ${this.formData.terms ? 'Yes' : 'No'}</li>
        </ul>
      `);

      $success.removeClass('hidden');

      // Scroll to success message
      $success[0].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  /**
   * Reset form to initial state
   */
  handleReset() {
    // Reset form data
    this.formData = {
      name: '',
      email: '',
      password: '',
      age: '',
      category: '',
      plan: 'basic',
      message: '',
      newsletter: false,
      terms: false
    };

    this.errors = {};
    this.submitted = false;

    // Reset all inputs
    this.nameInput.setState({ value: '' });
    this.emailInput.setState({ value: '' });
    this.passwordInput.setState({ value: '' });
    this.ageInput.setState({ value: '' });
    this.categorySelect.setState({ value: '' });
    this.messageTextarea.setState({ value: '' });
    this.newsletterCheckbox.setState({ checked: false });
    this.termsCheckbox.setState({ checked: false });

    // Reset radio buttons
    this.$el.find('.radio-plan[value="basic"]').prop('checked', true);
    this.$el.find('.selected-plan span').text('Basic Plan');

    // Hide all error messages
    this.$el.find('[class^="error-"]').addClass('hidden');
    this.$el.find('.validation-summary').addClass('hidden');
    this.$el.find('.success-message').addClass('hidden');

    this.updateFormState();
  }

  /**
   * Update the form state display
   */
  updateFormState() {
    const stateJson = JSON.stringify(this.formData, null, 2);
    this.$el.find('.form-state-json').text(stateJson);
  }
}

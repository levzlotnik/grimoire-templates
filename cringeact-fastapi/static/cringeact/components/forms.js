import { Component } from '../core.js';

/**
 * @typedef {Object} ButtonProps
 * @property {string} label - Button text
 * @property {string} [variant='primary'] - Button style (primary|secondary|danger|success)
 * @property {string} [size='md'] - Button size (sm|md|lg)
 * @property {boolean} [disabled=false] - Disabled state
 * @property {string} [className=''] - Additional CSS classes
 */

/**
 * Button component with Tailwind styling
 */
export class Button extends Component {
  /**
   * @param {jQuery} $el
   * @param {ButtonProps} props
   */
  constructor($el, props, children = []) {
    super($el, props, children);
    this.$button = this.$el.find('.btn');
    this.click_listeners = [];
  }

  build() {
    const { label = 'Button', variant = 'primary', size = 'md', className = '' } = this.props;

    const variantClasses = {
      primary: 'bg-blue-600 hover:bg-blue-700 text-white',
      secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800',
      danger: 'bg-red-600 hover:bg-red-700 text-white',
      success: 'bg-green-600 hover:bg-green-700 text-white',
    };

    const sizeClasses = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-4 py-2 text-base',
      lg: 'px-6 py-3 text-lg',
    };

    const classes = `btn font-medium rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

    return `<button class="${classes}">${label}</button>`;
  }

  onMount() {
    this.$button.on('click', (e) => {
      if (!this.state.disabled) {
        this.click_listeners.forEach(fn => fn(e));
      }
    });
  }

  render() {
    if (this.state.label) {
      this.$button.text(this.state.label);
    }
    this.$button.prop('disabled', !!this.state.disabled);
  }

  /**
   * Register a click handler
   * @param {Function} fn - Click handler function
   */
  addClickListener(fn) {
    this.click_listeners.push(fn);
  }
}


/**
 * @typedef {Object} InputProps
 * @property {string} [type='text'] - Input type (text|email|password|number|tel|url)
 * @property {string} [placeholder=''] - Placeholder text
 * @property {string} [label=''] - Label text
 * @property {boolean} [required=false] - Required field
 * @property {string} [className=''] - Additional CSS classes
 */

/**
 * Input component with label
 */
export class Input extends Component {
  /**
   * @param {jQuery} $el
   * @param {InputProps} props
   */
  constructor($el, props, children = []) {
    super($el, props, children);
    this.$input = this.$el.find('.input-field');
    this.$label = this.$el.find('.input-label');
    this.change_listeners = [];
  }

  build() {
    const { type = 'text', placeholder = '', label = '', required = false, className = '' } = this.props;

    const inputClasses = 'input-field w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent';

    return `
      <div class="${className}">
        ${label ? `<label class="input-label block text-sm font-medium text-gray-700 mb-1">${label}${required ? ' <span class="text-red-500">*</span>' : ''}</label>` : ''}
        <input
          type="${type}"
          class="${inputClasses}"
          placeholder="${placeholder}"
          ${required ? 'required' : ''}
        />
      </div>
    `;
  }

  onMount() {
    this.$input.on('input', (e) => {
      const value = e.target.value;
      this.state.value = value;
      this.change_listeners.forEach(fn => fn(value));
    });
  }

  render() {
    if (this.state.value !== undefined) {
      this.$input.val(this.state.value);
    }
    if (this.state.error) {
      this.$input.addClass('border-red-500');
    } else {
      this.$input.removeClass('border-red-500');
    }
  }

  /**
   * Register a change handler
   * @param {Function} fn - Change handler function (receives value)
   */
  addChangeListener(fn) {
    this.change_listeners.push(fn);
  }

  /**
   * Get current input value
   * @returns {string}
   */
  getValue() {
    return this.$input.val();
  }
}


/**
 * @typedef {Object} TextAreaProps
 * @property {string} [placeholder=''] - Placeholder text
 * @property {string} [label=''] - Label text
 * @property {number} [rows=4] - Number of rows
 * @property {boolean} [required=false] - Required field
 * @property {string} [className=''] - Additional CSS classes
 */

/**
 * TextArea component
 */
export class TextArea extends Component {
  /**
   * @param {jQuery} $el
   * @param {TextAreaProps} props
   */
  constructor($el, props, children = []) {
    super($el, props, children);
    this.$textarea = this.$el.find('.textarea-field');
    this.change_listeners = [];
  }

  build() {
    const { placeholder = '', label = '', rows = 4, required = false, className = '' } = this.props;

    const textareaClasses = 'textarea-field w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-y';

    return `
      <div class="${className}">
        ${label ? `<label class="textarea-label block text-sm font-medium text-gray-700 mb-1">${label}${required ? ' <span class="text-red-500">*</span>' : ''}</label>` : ''}
        <textarea
          class="${textareaClasses}"
          placeholder="${placeholder}"
          rows="${rows}"
          ${required ? 'required' : ''}
        ></textarea>
      </div>
    `;
  }

  onMount() {
    this.$textarea.on('input', (e) => {
      const value = e.target.value;
      this.state.value = value;
      this.change_listeners.forEach(fn => fn(value));
    });
  }

  render() {
    if (this.state.value !== undefined) {
      this.$textarea.val(this.state.value);
    }
  }

  addChangeListener(fn) {
    this.change_listeners.push(fn);
  }

  getValue() {
    return this.$textarea.val();
  }
}


/**
 * @typedef {Object} SelectOption
 * @property {string|number} value - Option value
 * @property {string} label - Option label
 */

/**
 * @typedef {Object} SelectProps
 * @property {SelectOption[]} options - Select options
 * @property {string} [label=''] - Label text
 * @property {string} [placeholder='Select...'] - Placeholder text
 * @property {boolean} [required=false] - Required field
 * @property {string} [className=''] - Additional CSS classes
 */

/**
 * Select dropdown component
 */
export class Select extends Component {
  /**
   * @param {jQuery} $el
   * @property {SelectProps} props
   */
  constructor($el, props, children = []) {
    super($el, props, children);
    this.$select = this.$el.find('.select-field');
    this.change_listeners = [];
  }

  build() {
    const { options = [], label = '', placeholder = 'Select...', required = false, className = '' } = this.props;

    const selectClasses = 'select-field w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white';

    const optionsHtml = [
      placeholder ? `<option value="">${placeholder}</option>` : '',
      ...options.map(opt => `<option value="${opt.value}">${opt.label}</option>`)
    ].join('');

    return `
      <div class="${className}">
        ${label ? `<label class="select-label block text-sm font-medium text-gray-700 mb-1">${label}${required ? ' <span class="text-red-500">*</span>' : ''}</label>` : ''}
        <select class="${selectClasses}" ${required ? 'required' : ''}>
          ${optionsHtml}
        </select>
      </div>
    `;
  }

  onMount() {
    this.$select.on('change', (e) => {
      const value = e.target.value;
      this.state.value = value;
      this.change_listeners.forEach(fn => fn(value));
    });
  }

  render() {
    if (this.state.value !== undefined) {
      this.$select.val(this.state.value);
    }
  }

  addChangeListener(fn) {
    this.change_listeners.push(fn);
  }

  getValue() {
    return this.$select.val();
  }
}


/**
 * @typedef {Object} CheckboxProps
 * @property {string} label - Checkbox label
 * @property {boolean} [checked=false] - Initial checked state
 * @property {string} [className=''] - Additional CSS classes
 */

/**
 * Checkbox component
 */
export class Checkbox extends Component {
  /**
   * @param {jQuery} $el
   * @param {CheckboxProps} props
   */
  constructor($el, props, children = []) {
    super($el, props, children);
    this.$checkbox = this.$el.find('.checkbox-input');
    this.change_listeners = [];
  }

  build() {
    const { label = '', checked = false, className = '' } = this.props;

    return `
      <div class="flex items-center ${className}">
        <input
          type="checkbox"
          class="checkbox-input h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          ${checked ? 'checked' : ''}
        />
        <label class="ml-2 block text-sm text-gray-900">${label}</label>
      </div>
    `;
  }

  onMount() {
    this.$checkbox.on('change', (e) => {
      const checked = e.target.checked;
      this.state.checked = checked;
      this.change_listeners.forEach(fn => fn(checked));
    });
  }

  render() {
    if (this.state.checked !== undefined) {
      this.$checkbox.prop('checked', this.state.checked);
    }
  }

  addChangeListener(fn) {
    this.change_listeners.push(fn);
  }

  isChecked() {
    return this.$checkbox.prop('checked');
  }
}

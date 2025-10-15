import { Component } from '../core.js';

/**
 * @typedef {Object} AlertProps
 * @property {string} [type='info'] - Alert type (info|success|warning|error)
 * @property {boolean} [dismissible=false] - Whether alert can be dismissed
 * @property {string} [className=''] - Additional CSS classes
 */

/**
 * Alert component - Colored alert box with optional dismiss button
 */
export class Alert extends Component {
  /**
   * @param {jQuery} $el
   * @param {AlertProps} props
   * @param {Array} children - Alert content (HTML strings)
   */
  constructor($el, props, children = []) {
    super($el, props, children);
    this.$alert = this.$el.find('.alert-box');
    this.$closeBtn = this.$el.find('.alert-close');
  }

  build() {
    const { type = 'info', dismissible = false, className = '' } = this.props;

    const typeConfig = {
      info: {
        bg: 'bg-blue-50 border-blue-200',
        text: 'text-blue-800',
        icon: '<svg class="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/></svg>'
      },
      success: {
        bg: 'bg-green-50 border-green-200',
        text: 'text-green-800',
        icon: '<svg class="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>'
      },
      warning: {
        bg: 'bg-yellow-50 border-yellow-200',
        text: 'text-yellow-800',
        icon: '<svg class="w-5 h-5 text-yellow-600" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/></svg>'
      },
      error: {
        bg: 'bg-red-50 border-red-200',
        text: 'text-red-800',
        icon: '<svg class="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/></svg>'
      }
    };

    const config = typeConfig[type] || typeConfig.info;
    const content = this.children.join('');

    return `
      <div class="alert-box ${config.bg} ${config.text} border rounded-lg p-4 flex items-start ${className}">
        <div class="flex-shrink-0 alert-icon">
          ${config.icon}
        </div>
        <div class="ml-3 flex-1 alert-content">
          ${content}
        </div>
        ${dismissible ? `
          <button class="alert-close flex-shrink-0 ml-4 inline-flex text-gray-400 hover:text-gray-500 focus:outline-none">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"/>
            </svg>
          </button>
        ` : ''}
      </div>
    `;
  }

  onMount() {
    const { dismissible = false } = this.props;

    if (dismissible) {
      this.$closeBtn.on('click', () => {
        this.$alert.fadeOut(200, () => {
          this.$alert.remove();
        });
      });
    }
  }

  render() {
    if (this.state.content) {
      this.$el.find('.alert-content').html(this.state.content);
    }
  }
}


/**
 * @typedef {Object} ToastProps
 * @property {string} message - Toast message
 * @property {string} [type='info'] - Toast type (info|success|warning|error)
 * @property {number} [duration=3000] - Auto-dismiss duration in ms (0 = no auto-dismiss)
 */

/**
 * Toast component - Temporary notification that auto-dismisses
 * Positioned fixed at top-right of viewport
 */
export class Toast extends Component {
  /**
   * @param {jQuery} $el
   * @param {ToastProps} props
   */
  constructor($el, props, children = []) {
    super($el, props, children);
    this.$toast = this.$el.find('.toast-container');
    this.timeoutId = null;
  }

  build() {
    const { message = '', type = 'info', duration = 3000 } = this.props;

    const typeConfig = {
      info: {
        bg: 'bg-blue-600',
        icon: '<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/></svg>'
      },
      success: {
        bg: 'bg-green-600',
        icon: '<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>'
      },
      warning: {
        bg: 'bg-yellow-500',
        icon: '<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/></svg>'
      },
      error: {
        bg: 'bg-red-600',
        icon: '<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/></svg>'
      }
    };

    const config = typeConfig[type] || typeConfig.info;

    return `
      <div class="toast-container fixed top-4 right-4 z-50 transform translate-x-full transition-transform duration-300 ease-out">
        <div class="${config.bg} text-white px-6 py-4 rounded-lg shadow-lg flex items-center space-x-3 min-w-[300px] max-w-md">
          <div class="flex-shrink-0 toast-icon">
            ${config.icon}
          </div>
          <div class="flex-1 toast-message text-sm font-medium">
            ${message}
          </div>
          <button class="toast-close flex-shrink-0 text-white hover:text-gray-200 focus:outline-none">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"/>
            </svg>
          </button>
        </div>
      </div>
    `;
  }

  onMount() {
    const { duration = 3000 } = this.props;
    const $closeBtn = this.$el.find('.toast-close');

    // Slide in animation
    setTimeout(() => {
      this.$toast.removeClass('translate-x-full');
    }, 10);

    // Auto-dismiss
    if (duration > 0) {
      this.timeoutId = setTimeout(() => {
        this.dismiss();
      }, duration);
    }

    // Manual dismiss
    $closeBtn.on('click', () => {
      if (this.timeoutId) {
        clearTimeout(this.timeoutId);
      }
      this.dismiss();
    });
  }

  /**
   * Dismiss the toast with animation
   */
  dismiss() {
    this.$toast.addClass('translate-x-full');
    setTimeout(() => {
      this.$el.remove();
    }, 300);
  }

  render() {
    if (this.state.message) {
      this.$el.find('.toast-message').text(this.state.message);
    }
  }
}


/**
 * @typedef {Object} ModalProps
 * @property {string} [title=''] - Modal title
 * @property {string} [className=''] - Additional CSS classes for modal content
 */

/**
 * Modal component - Overlay dialog with backdrop
 * Can be opened/closed programmatically and closes on ESC key or backdrop click
 */
export class Modal extends Component {
  /**
   * @param {jQuery} $el
   * @param {ModalProps} props
   * @param {Array} children - Modal body content (HTML strings)
   */
  constructor($el, props, children = []) {
    super($el, props, children);
    this.$backdrop = this.$el.find('.modal-backdrop');
    this.$modal = this.$el.find('.modal-content');
    this.$closeBtn = this.$el.find('.modal-close');
    this.$title = this.$el.find('.modal-title');
    this.$body = this.$el.find('.modal-body');
  }

  build() {
    const { title = '', className = '' } = this.props;
    const content = this.children.join('');

    return `
      <div class="modal-backdrop fixed inset-0 bg-black bg-opacity-50 z-50 hidden items-center justify-center">
        <div class="modal-content bg-white rounded-lg shadow-xl max-w-lg w-full mx-4 transform scale-95 transition-transform duration-200 ${className}">
          <div class="modal-header flex items-center justify-between px-6 py-4 border-b border-gray-200">
            <h3 class="modal-title text-lg font-semibold text-gray-900">${title}</h3>
            <button class="modal-close text-gray-400 hover:text-gray-600 focus:outline-none">
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"/>
              </svg>
            </button>
          </div>
          <div class="modal-body px-6 py-4">
            ${content}
          </div>
        </div>
      </div>
    `;
  }

  onMount() {
    // Close button
    this.$closeBtn.on('click', () => {
      this.close();
    });

    // Close on backdrop click
    this.$backdrop.on('click', (e) => {
      if (e.target === this.$backdrop[0]) {
        this.close();
      }
    });

    // Close on ESC key
    $(document).on('keydown.modal', (e) => {
      if (e.key === 'Escape' && this.$backdrop.is(':visible')) {
        this.close();
      }
    });
  }

  /**
   * Open the modal
   */
  open() {
    this.$backdrop.removeClass('hidden').addClass('flex');
    // Trigger animation
    setTimeout(() => {
      this.$modal.removeClass('scale-95').addClass('scale-100');
    }, 10);
    // Prevent body scroll
    $('body').css('overflow', 'hidden');
  }

  /**
   * Close the modal
   */
  close() {
    this.$modal.removeClass('scale-100').addClass('scale-95');
    setTimeout(() => {
      this.$backdrop.removeClass('flex').addClass('hidden');
      // Restore body scroll
      $('body').css('overflow', '');
    }, 200);
  }

  render() {
    if (this.state.title) {
      this.$title.text(this.state.title);
    }
    if (this.state.body) {
      this.$body.html(this.state.body);
    }
  }
}


/**
 * @typedef {Object} SpinnerProps
 * @property {string} [size='md'] - Spinner size (sm|md|lg)
 * @property {string} [color='blue'] - Spinner color (blue|green|red|yellow|gray|white)
 * @property {string} [className=''] - Additional CSS classes
 */

/**
 * Spinner component - Animated loading indicator
 */
export class Spinner extends Component {
  /**
   * @param {jQuery} $el
   * @param {SpinnerProps} props
   */
  constructor($el, props, children = []) {
    super($el, props, children);
  }

  build() {
    const { size = 'md', color = 'blue', className = '' } = this.props;

    const sizeClasses = {
      sm: 'w-4 h-4 border-2',
      md: 'w-8 h-8 border-3',
      lg: 'w-12 h-12 border-4'
    };

    const colorClasses = {
      blue: 'border-blue-600 border-t-transparent',
      green: 'border-green-600 border-t-transparent',
      red: 'border-red-600 border-t-transparent',
      yellow: 'border-yellow-600 border-t-transparent',
      gray: 'border-gray-600 border-t-transparent',
      white: 'border-white border-t-transparent'
    };

    const spinnerSize = sizeClasses[size] || sizeClasses.md;
    const spinnerColor = colorClasses[color] || colorClasses.blue;

    return `
      <div class="spinner-container inline-flex items-center justify-center ${className}">
        <div class="spinner ${spinnerSize} ${spinnerColor} rounded-full animate-spin"></div>
      </div>
    `;
  }

  onMount() {
    // Add spin animation if not already in CSS
    if (!$('#spinner-animation').length) {
      $('head').append(`
        <style id="spinner-animation">
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          .animate-spin {
            animation: spin 1s linear infinite;
          }
        </style>
      `);
    }
  }

  render() {
    // Spinner is static, but we can show/hide it
    if (this.state.visible !== undefined) {
      this.$el.toggle(this.state.visible);
    }
  }
}

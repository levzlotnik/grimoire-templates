import { Component } from '/cringeact/core.js';
import { Alert } from '/cringeact/components/feedback.js';

/**
 * Alerts Showcase Component
 * Demonstrates all alert types with dismissible and interactive examples
 */
export class AlertsShowcase extends Component {
  constructor($el, props, children = []) {
    super($el, props, children);

    // Alert visibility state
    this.alertState = {
      info: true,
      success: true,
      warning: true,
      error: true,
      dismissibleInfo: true,
      dismissibleSuccess: true,
      dismissibleWarning: true,
      dismissibleError: true,
      withAction: true,
      withLink: true,
      dynamic: false
    };

    // Initialize child components after build() runs
    this.initializeComponents();
  }

  initializeComponents() {
    // We'll create alert components dynamically in onMount
    // since they need to be dismissible
  }

  build() {
    return `
      <div class="space-y-8">
        <!-- Header -->
        <div class="mb-8">
          <h2 class="text-3xl font-bold text-gray-900 mb-2">Alerts Showcase</h2>
          <p class="text-gray-600">Demonstrating alert components for different message types and use cases</p>
        </div>

        <!-- Basic Alert Types Section -->
        <section class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 class="text-xl font-semibold text-gray-900 mb-4">Basic Alert Types</h3>
          <p class="text-sm text-gray-600 mb-6">Four core alert types for different message contexts</p>

          <div class="space-y-4">
            <!-- Info Alert -->
            <div class="alert-info-basic"></div>

            <!-- Success Alert -->
            <div class="alert-success-basic"></div>

            <!-- Warning Alert -->
            <div class="alert-warning-basic"></div>

            <!-- Error Alert -->
            <div class="alert-error-basic"></div>
          </div>

          <div class="mt-6 p-4 bg-gray-50 rounded-md">
            <h4 class="text-sm font-semibold text-gray-700 mb-2">Usage Example:</h4>
            <pre class="text-xs text-gray-600 overflow-x-auto"><code>const alert = new Alert($el, {
  type: 'info', // 'info' | 'success' | 'warning' | 'error'
  dismissible: false
}, ['&lt;strong&gt;Info:&lt;/strong&gt; This is an informational message.']);</code></pre>
          </div>
        </section>

        <!-- Dismissible Alerts Section -->
        <section class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 class="text-xl font-semibold text-gray-900 mb-4">Dismissible Alerts</h3>
          <p class="text-sm text-gray-600 mb-6">Alerts with close buttons that fade out when dismissed</p>

          <div class="space-y-4">
            <!-- Dismissible Info Alert -->
            <div class="alert-info-dismissible"></div>

            <!-- Dismissible Success Alert -->
            <div class="alert-success-dismissible"></div>

            <!-- Dismissible Warning Alert -->
            <div class="alert-warning-dismissible"></div>

            <!-- Dismissible Error Alert -->
            <div class="alert-error-dismissible"></div>
          </div>

          <button class="btn-reset-dismissible mt-4 px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors">
            Reset All Dismissible Alerts
          </button>

          <div class="mt-6 p-4 bg-gray-50 rounded-md">
            <h4 class="text-sm font-semibold text-gray-700 mb-2">Usage Example:</h4>
            <pre class="text-xs text-gray-600 overflow-x-auto"><code>const alert = new Alert($el, {
  type: 'success',
  dismissible: true // Enables close button
}, ['&lt;strong&gt;Success!&lt;/strong&gt; Your changes have been saved.']);</code></pre>
          </div>
        </section>

        <!-- Alerts with Custom Content Section -->
        <section class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 class="text-xl font-semibold text-gray-900 mb-4">Alerts with Custom Content</h3>
          <p class="text-sm text-gray-600 mb-6">Rich alerts with titles, paragraphs, lists, and action buttons</p>

          <div class="space-y-4">
            <!-- Alert with Action Button -->
            <div class="alert-with-action"></div>

            <!-- Alert with Link -->
            <div class="alert-with-link"></div>

            <!-- Alert with List -->
            <div class="alert-info-list"></div>
          </div>

          <div class="mt-6 p-4 bg-gray-50 rounded-md">
            <h4 class="text-sm font-semibold text-gray-700 mb-2">Usage Example:</h4>
            <pre class="text-xs text-gray-600 overflow-x-auto"><code>const alert = new Alert($el, {
  type: 'warning',
  dismissible: true
}, [
  '&lt;h4 class="font-semibold mb-1"&gt;Warning&lt;/h4&gt;',
  '&lt;p class="text-sm mb-2"&gt;Your session will expire soon.&lt;/p&gt;',
  '&lt;button class="text-sm underline"&gt;Extend Session&lt;/button&gt;'
]);</code></pre>
          </div>
        </section>

        <!-- Interactive Examples Section -->
        <section class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 class="text-xl font-semibold text-gray-900 mb-4">Interactive Examples</h3>
          <p class="text-sm text-gray-600 mb-6">Dynamically show and dismiss alerts with buttons</p>

          <div class="space-y-4">
            <div class="flex flex-wrap gap-2 mb-4">
              <button class="btn-show-info px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm">
                Show Info Alert
              </button>
              <button class="btn-show-success px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors text-sm">
                Show Success Alert
              </button>
              <button class="btn-show-warning px-4 py-2 bg-yellow-600 text-white rounded-md hover:bg-yellow-700 transition-colors text-sm">
                Show Warning Alert
              </button>
              <button class="btn-show-error px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors text-sm">
                Show Error Alert
              </button>
            </div>

            <!-- Dynamic Alert Container -->
            <div class="alert-dynamic"></div>
          </div>

          <div class="mt-6 p-4 bg-gray-50 rounded-md">
            <h4 class="text-sm font-semibold text-gray-700 mb-2">Dynamic Alert Pattern:</h4>
            <pre class="text-xs text-gray-600 overflow-x-auto"><code>// Show alert dynamically
const showAlert = (type, message) => {
  const $container = $('.alert-container');
  $container.empty();
  new Alert($container, {
    type: type,
    dismissible: true
  }, [message]);
};</code></pre>
          </div>
        </section>

        <!-- Alert Animations Section -->
        <section class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 class="text-xl font-semibold text-gray-900 mb-4">Alert Animations</h3>
          <p class="text-sm text-gray-600 mb-6">Alerts fade in when shown and fade out when dismissed</p>

          <div class="space-y-4">
            <p class="text-sm text-gray-700">
              Click the buttons above to see alerts fade in. Click the × button on any dismissible alert to see the fade-out animation.
            </p>

            <div class="p-4 bg-blue-50 border border-blue-200 rounded-md">
              <p class="text-sm text-blue-800">
                <strong>Note:</strong> All dismissible alerts use jQuery's fadeOut() animation (200ms) when closed.
                The Alert component automatically removes itself from the DOM after the animation completes.
              </p>
            </div>
          </div>
        </section>

        <!-- Alert Positioning Section -->
        <section class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 class="text-xl font-semibold text-gray-900 mb-4">Alert Best Practices</h3>
          <p class="text-sm text-gray-600 mb-4">Guidelines for effective alert usage</p>

          <div class="space-y-3 text-sm text-gray-700">
            <div class="flex items-start">
              <span class="text-green-500 mr-2 mt-0.5">✓</span>
              <div>
                <strong>Info (Blue):</strong> Use for general information, tips, or neutral notifications
              </div>
            </div>
            <div class="flex items-start">
              <span class="text-green-500 mr-2 mt-0.5">✓</span>
              <div>
                <strong>Success (Green):</strong> Use for successful operations, confirmations, or positive outcomes
              </div>
            </div>
            <div class="flex items-start">
              <span class="text-green-500 mr-2 mt-0.5">✓</span>
              <div>
                <strong>Warning (Yellow):</strong> Use for cautionary messages that require attention but aren't critical
              </div>
            </div>
            <div class="flex items-start">
              <span class="text-green-500 mr-2 mt-0.5">✓</span>
              <div>
                <strong>Error (Red):</strong> Use for errors, failures, or critical issues that need immediate attention
              </div>
            </div>
            <div class="flex items-start">
              <span class="text-blue-500 mr-2 mt-0.5">→</span>
              <div>
                <strong>Dismissible:</strong> Make alerts dismissible when the user should be able to hide them after reading
              </div>
            </div>
            <div class="flex items-start">
              <span class="text-blue-500 mr-2 mt-0.5">→</span>
              <div>
                <strong>Actions:</strong> Include action buttons for alerts that require user response
              </div>
            </div>
          </div>
        </section>

        <!-- Side-by-Side Comparison Section -->
        <section class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 class="text-xl font-semibold text-gray-900 mb-4">Side-by-Side Comparison</h3>
          <p class="text-sm text-gray-600 mb-6">Comparing dismissible vs non-dismissible alerts</p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 class="text-sm font-semibold text-gray-700 mb-3">Non-Dismissible</h4>
              <div class="space-y-3">
                <div class="alert-compare-info-static"></div>
                <div class="alert-compare-success-static"></div>
              </div>
              <p class="text-xs text-gray-600 mt-3">
                Use for critical information that must remain visible
              </p>
            </div>

            <div>
              <h4 class="text-sm font-semibold text-gray-700 mb-3">Dismissible</h4>
              <div class="space-y-3">
                <div class="alert-compare-info-dismissible"></div>
                <div class="alert-compare-success-dismissible"></div>
              </div>
              <p class="text-xs text-gray-600 mt-3">
                Use for messages users can acknowledge and hide
              </p>
            </div>
          </div>

          <button class="btn-reset-comparison mt-4 px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors text-sm">
            Reset Comparison Alerts
          </button>
        </section>
      </div>
    `;
  }

  onMount() {
    // Initialize all alert components
    this.createAlerts();

    // Reset dismissible alerts button
    this.$el.on('click', '.btn-reset-dismissible', () => {
      this.resetDismissibleAlerts();
    });

    // Reset comparison alerts button
    this.$el.on('click', '.btn-reset-comparison', () => {
      this.resetComparisonAlerts();
    });

    // Interactive alert buttons
    this.$el.on('click', '.btn-show-info', () => {
      this.showDynamicAlert('info', '<strong>Information:</strong> This is a dynamically created info alert!');
    });

    this.$el.on('click', '.btn-show-success', () => {
      this.showDynamicAlert('success', '<strong>Success!</strong> Your action completed successfully.');
    });

    this.$el.on('click', '.btn-show-warning', () => {
      this.showDynamicAlert('warning', '<strong>Warning:</strong> Please review this important message.');
    });

    this.$el.on('click', '.btn-show-error', () => {
      this.showDynamicAlert('error', '<strong>Error:</strong> Something went wrong. Please try again.');
    });

    // Alert action button handlers
    this.$el.on('click', '.btn-alert-action', () => {
      alert('Alert action button clicked!');
    });

    this.$el.on('click', '.btn-extend-session', () => {
      alert('Session extended!');
    });
  }

  /**
   * Create all alert components
   */
  createAlerts() {
    // Basic non-dismissible alerts
    new Alert(this.$el.find('.alert-info-basic'), {
      type: 'info',
      dismissible: false
    }, ['<strong>Information:</strong> New features are now available in your dashboard.']);

    new Alert(this.$el.find('.alert-success-basic'), {
      type: 'success',
      dismissible: false
    }, ['<strong>Success!</strong> Your changes have been saved successfully.']);

    new Alert(this.$el.find('.alert-warning-basic'), {
      type: 'warning',
      dismissible: false
    }, ['<strong>Warning:</strong> Please review your settings before continuing.']);

    new Alert(this.$el.find('.alert-error-basic'), {
      type: 'error',
      dismissible: false
    }, ['<strong>Error:</strong> There was an error processing your request.']);

    // Dismissible alerts
    this.createDismissibleAlerts();

    // Alerts with custom content
    new Alert(this.$el.find('.alert-with-action'), {
      type: 'success',
      dismissible: true
    }, [
      '<div class="flex items-center justify-between">',
      '  <div>',
      '    <h4 class="font-semibold mb-1">Payment Successful</h4>',
      '    <p class="text-sm">Your payment has been processed. Receipt sent to your email.</p>',
      '  </div>',
      '  <button class="btn-alert-action ml-4 px-3 py-1 bg-green-700 text-white rounded text-sm hover:bg-green-800 transition-colors">',
      '    View Receipt',
      '  </button>',
      '</div>'
    ]);

    new Alert(this.$el.find('.alert-with-link'), {
      type: 'warning',
      dismissible: true
    }, [
      '<div>',
      '  <h4 class="font-semibold mb-1">Session Expiring Soon</h4>',
      '  <p class="text-sm mb-2">Your session will expire in 5 minutes due to inactivity.</p>',
      '  <button class="btn-extend-session text-sm underline hover:no-underline">',
      '    Extend Session',
      '  </button>',
      '</div>'
    ]);

    new Alert(this.$el.find('.alert-info-list'), {
      type: 'info',
      dismissible: true
    }, [
      '<div>',
      '  <h4 class="font-semibold mb-2">System Maintenance Scheduled</h4>',
      '  <p class="text-sm mb-2">The following updates will be applied:</p>',
      '  <ul class="text-sm list-disc list-inside space-y-1 ml-2">',
      '    <li>Database optimization</li>',
      '    <li>Security patches</li>',
      '    <li>Performance improvements</li>',
      '  </ul>',
      '  <p class="text-sm mt-2">Estimated downtime: 30 minutes</p>',
      '</div>'
    ]);

    // Comparison alerts
    this.createComparisonAlerts();
  }

  /**
   * Create dismissible alerts
   */
  createDismissibleAlerts() {
    const $infoContainer = this.$el.find('.alert-info-dismissible');
    const $successContainer = this.$el.find('.alert-success-dismissible');
    const $warningContainer = this.$el.find('.alert-warning-dismissible');
    const $errorContainer = this.$el.find('.alert-error-dismissible');

    // Clear containers first
    $infoContainer.empty();
    $successContainer.empty();
    $warningContainer.empty();
    $errorContainer.empty();

    if (this.alertState.dismissibleInfo) {
      new Alert($infoContainer, {
        type: 'info',
        dismissible: true
      }, ['<strong>Info:</strong> Click the × button to dismiss this alert.']);
    }

    if (this.alertState.dismissibleSuccess) {
      new Alert($successContainer, {
        type: 'success',
        dismissible: true
      }, ['<strong>Success!</strong> This alert can be dismissed.']);
    }

    if (this.alertState.dismissibleWarning) {
      new Alert($warningContainer, {
        type: 'warning',
        dismissible: true
      }, ['<strong>Warning:</strong> Dismiss this when you have read it.']);
    }

    if (this.alertState.dismissibleError) {
      new Alert($errorContainer, {
        type: 'error',
        dismissible: true
      }, ['<strong>Error:</strong> Click × to acknowledge this error.']);
    }
  }

  /**
   * Create comparison alerts
   */
  createComparisonAlerts() {
    const $infoStatic = this.$el.find('.alert-compare-info-static');
    const $successStatic = this.$el.find('.alert-compare-success-static');
    const $infoDismissible = this.$el.find('.alert-compare-info-dismissible');
    const $successDismissible = this.$el.find('.alert-compare-success-dismissible');

    // Clear containers first
    $infoStatic.empty();
    $successStatic.empty();
    $infoDismissible.empty();
    $successDismissible.empty();

    // Static alerts
    new Alert($infoStatic, {
      type: 'info',
      dismissible: false
    }, ['<strong>Important:</strong> This stays visible']);

    new Alert($successStatic, {
      type: 'success',
      dismissible: false
    }, ['<strong>Complete:</strong> Cannot dismiss']);

    // Dismissible alerts
    if (this.alertState.info) {
      new Alert($infoDismissible, {
        type: 'info',
        dismissible: true
      }, ['<strong>Tip:</strong> You can dismiss this']);
    }

    if (this.alertState.success) {
      new Alert($successDismissible, {
        type: 'success',
        dismissible: true
      }, ['<strong>Done:</strong> Click × to hide']);
    }
  }

  /**
   * Reset all dismissible alerts
   */
  resetDismissibleAlerts() {
    this.alertState.dismissibleInfo = true;
    this.alertState.dismissibleSuccess = true;
    this.alertState.dismissibleWarning = true;
    this.alertState.dismissibleError = true;
    this.createDismissibleAlerts();
  }

  /**
   * Reset comparison alerts
   */
  resetComparisonAlerts() {
    this.alertState.info = true;
    this.alertState.success = true;
    this.createComparisonAlerts();
  }

  /**
   * Show a dynamic alert
   */
  showDynamicAlert(type, message) {
    const $container = this.$el.find('.alert-dynamic');
    $container.empty();

    // Create new alert with fade-in effect
    $container.hide();
    new Alert($container, {
      type: type,
      dismissible: true
    }, [message]);
    $container.fadeIn(200);
  }

  render() {
    // Component is mostly static, alerts manage their own state
  }
}

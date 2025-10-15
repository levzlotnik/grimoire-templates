import { Component } from '/cringeact/core.js';
import { Card } from '/cringeact/index.js';
import { CodeBlock } from '/cringeact/index.js';
import { Toast, Spinner } from '/cringeact/index.js';

/**
 * FeedbackShowcase Component
 *
 * Demonstrates feedback components like Toast, Spinner, Progress bars, Badges, and Status indicators.
 * Each example includes live interactive demos and code snippets.
 */
export class FeedbackShowcase extends Component {
  constructor($el, props, children = []) {
    super($el, props, children);
    this.state = {
      progress: 0,
      isLoading: false
    };
  }

  build() {
    return `
      <div class="space-y-8">
        <!-- Header -->
        <div class="mb-8">
          <h1 class="text-3xl font-bold text-gray-900 mb-2">Feedback Components</h1>
          <p class="text-gray-600">Toast notifications, loading spinners, progress bars, badges, and status indicators.</p>
        </div>

        <!-- Toast Notifications Section -->
        <div class="toast-section"></div>

        <!-- Loading Spinners Section -->
        <div class="spinner-section"></div>

        <!-- Progress Bars Section -->
        <div class="progress-section"></div>

        <!-- Badges Section -->
        <div class="badges-section"></div>

        <!-- Status Indicators Section -->
        <div class="status-section"></div>

        <!-- Full Page Loading Overlay -->
        <div class="overlay-section"></div>
      </div>
    `;
  }

  onMount() {
    this.createToastSection();
    this.createSpinnerSection();
    this.createProgressSection();
    this.createBadgesSection();
    this.createStatusSection();
    this.createOverlaySection();
  }

  /**
   * Create Toast Notifications Section
   */
  createToastSection() {
    const $section = this.$el.find('.toast-section');
    const card = new Card($section, { title: 'Toast Notifications' });
    $section.html(card.build());

    card.$body.html(`
      <div class="space-y-6">
        <!-- Toast Types -->
        <div>
          <h4 class="text-sm font-semibold text-gray-900 mb-3">Toast Types</h4>
          <div class="flex flex-wrap gap-3 mb-4">
            <button class="btn-toast-info px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
              Show Info Toast
            </button>
            <button class="btn-toast-success px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors">
              Show Success Toast
            </button>
            <button class="btn-toast-warning px-4 py-2 bg-yellow-500 text-white rounded-md hover:bg-yellow-600 transition-colors">
              Show Warning Toast
            </button>
            <button class="btn-toast-error px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors">
              Show Error Toast
            </button>
          </div>
          <div class="code-toast-types"></div>
        </div>

        <!-- Custom Duration -->
        <div>
          <h4 class="text-sm font-semibold text-gray-900 mb-3">Custom Duration</h4>
          <div class="flex flex-wrap gap-3 mb-4">
            <button class="btn-toast-short px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors">
              Short (1s)
            </button>
            <button class="btn-toast-medium px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors">
              Medium (3s)
            </button>
            <button class="btn-toast-long px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors">
              Long (5s)
            </button>
            <button class="btn-toast-persistent px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors">
              Persistent (Manual Close)
            </button>
          </div>
          <div class="code-toast-duration"></div>
        </div>
      </div>
    `);

    this.addCodeBlock(card.$body.find('.code-toast-types'), 'javascript', `// Create and show a toast
const toast = new Toast($('body'), {
  message: 'Operation completed successfully!',
  type: 'success',  // info|success|warning|error
  duration: 3000    // Auto-dismiss in 3 seconds
});
$('body').append(toast.build());
toast.onMount();`);

    this.addCodeBlock(card.$body.find('.code-toast-duration'), 'javascript', `// Custom duration
const toast = new Toast($('body'), {
  message: 'This will stay for 5 seconds',
  type: 'info',
  duration: 5000  // 5 seconds
});

// Persistent (no auto-dismiss)
const persistentToast = new Toast($('body'), {
  message: 'Close me manually',
  type: 'warning',
  duration: 0  // Won't auto-dismiss
});`);

    // Toast button handlers
    card.$body.find('.btn-toast-info').on('click', () => {
      this.showToast('This is an informational message', 'info', 3000);
    });

    card.$body.find('.btn-toast-success').on('click', () => {
      this.showToast('Operation completed successfully!', 'success', 3000);
    });

    card.$body.find('.btn-toast-warning').on('click', () => {
      this.showToast('Please review your input', 'warning', 3000);
    });

    card.$body.find('.btn-toast-error').on('click', () => {
      this.showToast('An error occurred. Please try again.', 'error', 3000);
    });

    // Duration buttons
    card.$body.find('.btn-toast-short').on('click', () => {
      this.showToast('This disappears quickly!', 'info', 1000);
    });

    card.$body.find('.btn-toast-medium').on('click', () => {
      this.showToast('Standard duration toast', 'info', 3000);
    });

    card.$body.find('.btn-toast-long').on('click', () => {
      this.showToast('This stays visible longer', 'info', 5000);
    });

    card.$body.find('.btn-toast-persistent').on('click', () => {
      this.showToast('Click X to close me manually', 'warning', 0);
    });
  }

  /**
   * Create Loading Spinners Section
   */
  createSpinnerSection() {
    const $section = this.$el.find('.spinner-section');
    const card = new Card($section, { title: 'Loading Spinners' });
    $section.html(card.build());

    card.$body.html(`
      <div class="space-y-6">
        <!-- Spinner Sizes -->
        <div>
          <h4 class="text-sm font-semibold text-gray-900 mb-3">Spinner Sizes</h4>
          <div class="flex items-center gap-6 mb-4">
            <div class="text-center">
              <div class="spinner-sm-demo mb-2"></div>
              <span class="text-sm text-gray-600">Small</span>
            </div>
            <div class="text-center">
              <div class="spinner-md-demo mb-2"></div>
              <span class="text-sm text-gray-600">Medium</span>
            </div>
            <div class="text-center">
              <div class="spinner-lg-demo mb-2"></div>
              <span class="text-sm text-gray-600">Large</span>
            </div>
          </div>
          <div class="code-spinner-sizes"></div>
        </div>

        <!-- Spinner Colors -->
        <div>
          <h4 class="text-sm font-semibold text-gray-900 mb-3">Spinner Colors</h4>
          <div class="flex items-center gap-6 mb-4">
            <div class="text-center">
              <div class="spinner-blue-demo mb-2"></div>
              <span class="text-sm text-gray-600">Blue</span>
            </div>
            <div class="text-center">
              <div class="spinner-green-demo mb-2"></div>
              <span class="text-sm text-gray-600">Green</span>
            </div>
            <div class="text-center">
              <div class="spinner-red-demo mb-2"></div>
              <span class="text-sm text-gray-600">Red</span>
            </div>
            <div class="text-center">
              <div class="spinner-yellow-demo mb-2"></div>
              <span class="text-sm text-gray-600">Yellow</span>
            </div>
          </div>
          <div class="code-spinner-colors"></div>
        </div>

        <!-- Spinner with Text -->
        <div>
          <h4 class="text-sm font-semibold text-gray-900 mb-3">Spinner with Text</h4>
          <div class="flex items-center gap-3 mb-4">
            <div class="spinner-text-demo"></div>
            <span class="text-gray-700">Loading data...</span>
          </div>
          <div class="code-spinner-text"></div>
        </div>

        <!-- Button with Spinner -->
        <div>
          <h4 class="text-sm font-semibold text-gray-900 mb-3">Button with Loading State</h4>
          <button class="btn-spinner-demo px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors flex items-center gap-2">
            <span class="btn-spinner-icon" style="display: none;"></span>
            <span class="btn-spinner-text">Click to Load</span>
          </button>
          <div class="code-spinner-button mt-4"></div>
        </div>
      </div>
    `);

    // Create spinner instances
    const spinnerSm = new Spinner(card.$body.find('.spinner-sm-demo'), { size: 'sm', color: 'blue' });
    card.$body.find('.spinner-sm-demo').html(spinnerSm.build());
    spinnerSm.onMount();

    const spinnerMd = new Spinner(card.$body.find('.spinner-md-demo'), { size: 'md', color: 'blue' });
    card.$body.find('.spinner-md-demo').html(spinnerMd.build());
    spinnerMd.onMount();

    const spinnerLg = new Spinner(card.$body.find('.spinner-lg-demo'), { size: 'lg', color: 'blue' });
    card.$body.find('.spinner-lg-demo').html(spinnerLg.build());
    spinnerLg.onMount();

    // Color spinners
    const spinnerBlue = new Spinner(card.$body.find('.spinner-blue-demo'), { size: 'md', color: 'blue' });
    card.$body.find('.spinner-blue-demo').html(spinnerBlue.build());
    spinnerBlue.onMount();

    const spinnerGreen = new Spinner(card.$body.find('.spinner-green-demo'), { size: 'md', color: 'green' });
    card.$body.find('.spinner-green-demo').html(spinnerGreen.build());
    spinnerGreen.onMount();

    const spinnerRed = new Spinner(card.$body.find('.spinner-red-demo'), { size: 'md', color: 'red' });
    card.$body.find('.spinner-red-demo').html(spinnerRed.build());
    spinnerRed.onMount();

    const spinnerYellow = new Spinner(card.$body.find('.spinner-yellow-demo'), { size: 'md', color: 'yellow' });
    card.$body.find('.spinner-yellow-demo').html(spinnerYellow.build());
    spinnerYellow.onMount();

    // Spinner with text
    const spinnerText = new Spinner(card.$body.find('.spinner-text-demo'), { size: 'md', color: 'blue' });
    card.$body.find('.spinner-text-demo').html(spinnerText.build());
    spinnerText.onMount();

    this.addCodeBlock(card.$body.find('.code-spinner-sizes'), 'javascript', `// Small spinner
const spinner = new Spinner($container, {
  size: 'sm',   // sm|md|lg
  color: 'blue'
});

// Medium spinner (default)
const spinner = new Spinner($container, {
  size: 'md',
  color: 'blue'
});

// Large spinner
const spinner = new Spinner($container, {
  size: 'lg',
  color: 'blue'
});`);

    this.addCodeBlock(card.$body.find('.code-spinner-colors'), 'javascript', `const spinner = new Spinner($container, {
  size: 'md',
  color: 'blue'  // blue|green|red|yellow|gray|white
});`);

    this.addCodeBlock(card.$body.find('.code-spinner-text'), 'javascript', `<div class="flex items-center gap-3">
  <div class="spinner-container"></div>
  <span>Loading data...</span>
</div>`);

    this.addCodeBlock(card.$body.find('.code-spinner-button'), 'javascript', `// Button with loading state
button.addEventListener('click', () => {
  button.disabled = true;
  spinnerElement.style.display = 'block';
  textElement.textContent = 'Loading...';

  // Simulate async operation
  setTimeout(() => {
    button.disabled = false;
    spinnerElement.style.display = 'none';
    textElement.textContent = 'Click to Load';
  }, 2000);
});`);

    // Button with spinner demo
    card.$body.find('.btn-spinner-demo').on('click', function() {
      const $btn = $(this);
      const $spinner = $btn.find('.btn-spinner-icon');
      const $text = $btn.find('.btn-spinner-text');

      $btn.prop('disabled', true);

      // Create and show spinner
      const spinner = new Spinner($spinner, { size: 'sm', color: 'white' });
      $spinner.html(spinner.build()).show();
      spinner.onMount();

      $text.text('Loading...');

      setTimeout(() => {
        $btn.prop('disabled', false);
        $spinner.hide().empty();
        $text.text('Click to Load');
      }, 2000);
    });
  }

  /**
   * Create Progress Bars Section
   */
  createProgressSection() {
    const $section = this.$el.find('.progress-section');
    const card = new Card($section, { title: 'Progress Bars' });
    $section.html(card.build());

    card.$body.html(`
      <div class="space-y-6">
        <!-- Interactive Progress -->
        <div>
          <h4 class="text-sm font-semibold text-gray-900 mb-3">Interactive Progress</h4>
          <div class="mb-4">
            <div class="flex justify-between text-sm text-gray-600 mb-2">
              <span>Progress</span>
              <span class="progress-value">0%</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-2">
              <div class="progress-bar bg-blue-600 h-2 rounded-full transition-all duration-300" style="width: 0%"></div>
            </div>
          </div>
          <button class="btn-simulate-progress px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
            Simulate Progress
          </button>
          <div class="code-progress-interactive mt-4"></div>
        </div>

        <!-- Different Colors -->
        <div>
          <h4 class="text-sm font-semibold text-gray-900 mb-3">Different States</h4>
          <div class="space-y-4">
            <div>
              <div class="flex justify-between text-sm text-gray-600 mb-2">
                <span>Success</span>
                <span>100%</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-3">
                <div class="bg-green-600 h-3 rounded-full" style="width: 100%"></div>
              </div>
            </div>
            <div>
              <div class="flex justify-between text-sm text-gray-600 mb-2">
                <span>Warning</span>
                <span>75%</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2">
                <div class="bg-yellow-500 h-2 rounded-full" style="width: 75%"></div>
              </div>
            </div>
            <div>
              <div class="flex justify-between text-sm text-gray-600 mb-2">
                <span>Error</span>
                <span>50%</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2">
                <div class="bg-red-600 h-2 rounded-full" style="width: 50%"></div>
              </div>
            </div>
            <div>
              <div class="flex justify-between text-sm text-gray-600 mb-2">
                <span>Info</span>
                <span>25%</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2">
                <div class="bg-blue-600 h-2 rounded-full" style="width: 25%"></div>
              </div>
            </div>
          </div>
          <div class="code-progress-colors mt-4"></div>
        </div>
      </div>
    `);

    this.addCodeBlock(card.$body.find('.code-progress-interactive'), 'javascript', `<div class="w-full bg-gray-200 rounded-full h-2">
  <div class="bg-blue-600 h-2 rounded-full transition-all duration-300"
       style="width: 65%"></div>
</div>

// Update progress dynamically
progressBar.style.width = progress + '%';`);

    this.addCodeBlock(card.$body.find('.code-progress-colors'), 'javascript', `<!-- Success (Green) -->
<div class="w-full bg-gray-200 rounded-full h-3">
  <div class="bg-green-600 h-3 rounded-full" style="width: 100%"></div>
</div>

<!-- Warning (Yellow) -->
<div class="w-full bg-gray-200 rounded-full h-2">
  <div class="bg-yellow-500 h-2 rounded-full" style="width: 75%"></div>
</div>

<!-- Error (Red) -->
<div class="w-full bg-gray-200 rounded-full h-2">
  <div class="bg-red-600 h-2 rounded-full" style="width: 50%"></div>
</div>`);

    // Simulate progress button
    card.$body.find('.btn-simulate-progress').on('click', () => {
      const $btn = card.$body.find('.btn-simulate-progress');
      const $progressBar = card.$body.find('.progress-bar');
      const $progressValue = card.$body.find('.progress-value');

      $btn.prop('disabled', true);
      this.setState({ progress: 0, isLoading: true });
      $progressBar.css('width', '0%');
      $progressValue.text('0%');

      const interval = setInterval(() => {
        this.setState({ progress: this.state.progress + 10 });
        const currentProgress = this.state.progress;

        $progressBar.css('width', currentProgress + '%');
        $progressValue.text(currentProgress + '%');

        if (currentProgress >= 100) {
          clearInterval(interval);
          this.setState({ isLoading: false });
          $btn.prop('disabled', false);
        }
      }, 200);
    });
  }

  /**
   * Create Badges Section
   */
  createBadgesSection() {
    const $section = this.$el.find('.badges-section');
    const card = new Card($section, { title: 'Badges' });
    $section.html(card.build());

    card.$body.html(`
      <div class="space-y-6">
        <!-- Badge Variants -->
        <div>
          <h4 class="text-sm font-semibold text-gray-900 mb-3">Badge Variants</h4>
          <div class="flex flex-wrap gap-3 mb-4">
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
              Default
            </span>
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              Primary
            </span>
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
              Success
            </span>
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
              Warning
            </span>
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
              Danger
            </span>
          </div>
          <div class="code-badge-variants"></div>
        </div>

        <!-- Badges on Buttons -->
        <div>
          <h4 class="text-sm font-semibold text-gray-900 mb-3">Badges on Buttons</h4>
          <div class="flex flex-wrap gap-3 mb-4">
            <button class="relative px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
              Messages
              <span class="absolute -top-1 -right-1 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white bg-red-600 rounded-full">
                3
              </span>
            </button>
            <button class="relative px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors">
              Notifications
              <span class="absolute -top-1 -right-1 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white bg-green-600 rounded-full">
                12
              </span>
            </button>
          </div>
          <div class="code-badge-buttons"></div>
        </div>

        <!-- Notification Badges -->
        <div>
          <h4 class="text-sm font-semibold text-gray-900 mb-3">Notification Badges</h4>
          <div class="flex flex-wrap gap-6 mb-4">
            <div class="relative inline-block">
              <svg class="h-8 w-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span class="absolute -top-1 -right-1 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-red-600 rounded-full">
                9
              </span>
            </div>
            <div class="relative inline-block">
              <svg class="h-8 w-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span class="absolute -top-1 -right-1 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-blue-600 rounded-full">
                5
              </span>
            </div>
            <div class="relative inline-block">
              <svg class="h-8 w-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span class="absolute -top-0 -right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></span>
            </div>
          </div>
          <div class="code-badge-notifications"></div>
        </div>

        <!-- Status Badges -->
        <div>
          <h4 class="text-sm font-semibold text-gray-900 mb-3">Status Badges</h4>
          <div class="flex flex-wrap gap-3 mb-4">
            <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
              <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
              </svg>
              Active
            </span>
            <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800">
              <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd"/>
              </svg>
              Pending
            </span>
            <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800">
              <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/>
              </svg>
              Failed
            </span>
            <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800">
              <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 000 2h6a1 1 0 100-2H7z" clip-rule="evenodd"/>
              </svg>
              Disabled
            </span>
          </div>
          <div class="code-badge-status"></div>
        </div>
      </div>
    `);

    this.addCodeBlock(card.$body.find('.code-badge-variants'), 'javascript', `<!-- Default -->
<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
  Default
</span>

<!-- Primary -->
<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
  Primary
</span>

<!-- Success -->
<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
  Success
</span>

<!-- Warning -->
<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
  Warning
</span>

<!-- Danger -->
<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
  Danger
</span>`);

    this.addCodeBlock(card.$body.find('.code-badge-buttons'), 'javascript', `<button class="relative px-4 py-2 bg-blue-600 text-white rounded-md">
  Messages
  <span class="absolute -top-1 -right-1 inline-flex items-center justify-center px-2 py-1 text-xs font-bold text-white bg-red-600 rounded-full">
    3
  </span>
</button>`);

    this.addCodeBlock(card.$body.find('.code-badge-notifications'), 'javascript', `<!-- Notification count badge -->
<div class="relative inline-block">
  <svg class="h-8 w-8"><!-- Icon --></svg>
  <span class="absolute -top-1 -right-1 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-red-600 rounded-full">
    9
  </span>
</div>

<!-- Online status indicator -->
<div class="relative inline-block">
  <svg class="h-8 w-8"><!-- Icon --></svg>
  <span class="absolute -top-0 -right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></span>
</div>`);

    this.addCodeBlock(card.$body.find('.code-badge-status'), 'javascript', `<!-- Status badge with icon -->
<span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
  <svg class="w-4 h-4 mr-1" fill="currentColor">
    <!-- Check icon -->
  </svg>
  Active
</span>`);
  }

  /**
   * Create Status Indicators Section
   */
  createStatusSection() {
    const $section = this.$el.find('.status-section');
    const card = new Card($section, { title: 'Status Indicators' });
    $section.html(card.build());

    card.$body.html(`
      <div class="space-y-6">
        <!-- Basic Status Dots -->
        <div>
          <h4 class="text-sm font-semibold text-gray-900 mb-3">Status Dots</h4>
          <div class="flex flex-wrap gap-6 mb-4">
            <div class="flex items-center space-x-2">
              <div class="h-3 w-3 bg-green-500 rounded-full"></div>
              <span class="text-sm text-gray-700">Online</span>
            </div>
            <div class="flex items-center space-x-2">
              <div class="h-3 w-3 bg-yellow-500 rounded-full"></div>
              <span class="text-sm text-gray-700">Away</span>
            </div>
            <div class="flex items-center space-x-2">
              <div class="h-3 w-3 bg-red-500 rounded-full"></div>
              <span class="text-sm text-gray-700">Offline</span>
            </div>
            <div class="flex items-center space-x-2">
              <div class="h-3 w-3 bg-gray-400 rounded-full"></div>
              <span class="text-sm text-gray-700">Unknown</span>
            </div>
          </div>
          <div class="code-status-dots"></div>
        </div>

        <!-- Animated Status Indicators -->
        <div>
          <h4 class="text-sm font-semibold text-gray-900 mb-3">Animated Indicators</h4>
          <div class="flex flex-wrap gap-6 mb-4">
            <div class="flex items-center space-x-2">
              <div class="h-3 w-3 bg-green-500 rounded-full animate-pulse"></div>
              <span class="text-sm text-gray-700">Active (Pulsing)</span>
            </div>
            <div class="flex items-center space-x-2">
              <div class="relative">
                <div class="h-3 w-3 bg-blue-500 rounded-full"></div>
                <div class="absolute inset-0 bg-blue-500 rounded-full animate-ping opacity-75"></div>
              </div>
              <span class="text-sm text-gray-700">Processing (Ping)</span>
            </div>
          </div>
          <div class="code-status-animated"></div>
        </div>

        <!-- Status with Text -->
        <div>
          <h4 class="text-sm font-semibold text-gray-900 mb-3">Status Labels</h4>
          <div class="space-y-2 mb-4">
            <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span class="text-sm font-medium text-gray-700">Server Status</span>
              <div class="flex items-center space-x-2">
                <div class="h-2 w-2 bg-green-500 rounded-full"></div>
                <span class="text-sm text-green-700 font-medium">Operational</span>
              </div>
            </div>
            <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span class="text-sm font-medium text-gray-700">Database</span>
              <div class="flex items-center space-x-2">
                <div class="h-2 w-2 bg-yellow-500 rounded-full"></div>
                <span class="text-sm text-yellow-700 font-medium">Degraded</span>
              </div>
            </div>
            <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span class="text-sm font-medium text-gray-700">API</span>
              <div class="flex items-center space-x-2">
                <div class="h-2 w-2 bg-red-500 rounded-full"></div>
                <span class="text-sm text-red-700 font-medium">Down</span>
              </div>
            </div>
          </div>
          <div class="code-status-labels"></div>
        </div>
      </div>
    `);

    this.addCodeBlock(card.$body.find('.code-status-dots'), 'javascript', `<div class="flex items-center space-x-2">
  <div class="h-3 w-3 bg-green-500 rounded-full"></div>
  <span class="text-sm text-gray-700">Online</span>
</div>

<div class="flex items-center space-x-2">
  <div class="h-3 w-3 bg-yellow-500 rounded-full"></div>
  <span class="text-sm text-gray-700">Away</span>
</div>

<div class="flex items-center space-x-2">
  <div class="h-3 w-3 bg-red-500 rounded-full"></div>
  <span class="text-sm text-gray-700">Offline</span>
</div>`);

    this.addCodeBlock(card.$body.find('.code-status-animated'), 'javascript', `<!-- Pulsing indicator -->
<div class="h-3 w-3 bg-green-500 rounded-full animate-pulse"></div>

<!-- Ping animation -->
<div class="relative">
  <div class="h-3 w-3 bg-blue-500 rounded-full"></div>
  <div class="absolute inset-0 bg-blue-500 rounded-full animate-ping opacity-75"></div>
</div>`);

    this.addCodeBlock(card.$body.find('.code-status-labels'), 'javascript', `<div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
  <span class="text-sm font-medium text-gray-700">Server Status</span>
  <div class="flex items-center space-x-2">
    <div class="h-2 w-2 bg-green-500 rounded-full"></div>
    <span class="text-sm text-green-700 font-medium">Operational</span>
  </div>
</div>`);
  }

  /**
   * Create Full Page Loading Overlay Section
   */
  createOverlaySection() {
    const $section = this.$el.find('.overlay-section');
    const card = new Card($section, { title: 'Full Page Loading Overlay' });
    $section.html(card.build());

    card.$body.html(`
      <div class="space-y-6">
        <div>
          <h4 class="text-sm font-semibold text-gray-900 mb-3">Loading Overlay</h4>
          <p class="text-sm text-gray-600 mb-4">Show a full-page loading overlay with spinner</p>
          <button class="btn-show-overlay px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
            Show Loading Overlay
          </button>
          <div class="code-overlay mt-4"></div>
        </div>
      </div>
    `);

    this.addCodeBlock(card.$body.find('.code-overlay'), 'javascript', `<!-- Full page loading overlay -->
<div class="loading-overlay fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
  <div class="bg-white rounded-lg p-6 flex flex-col items-center">
    <div class="spinner-container mb-3"></div>
    <p class="text-gray-700">Loading...</p>
  </div>
</div>

<script>
// Show overlay
$('.loading-overlay').fadeIn(200);

// Hide overlay after operation
setTimeout(() => {
  $('.loading-overlay').fadeOut(200);
}, 2000);
</script>`);

    // Show overlay button
    card.$body.find('.btn-show-overlay').on('click', () => {
      // Create overlay
      const $overlay = $(`
        <div class="loading-overlay fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center" style="display: none;">
          <div class="bg-white rounded-lg p-8 flex flex-col items-center shadow-xl">
            <div class="overlay-spinner mb-4"></div>
            <p class="text-gray-700 font-medium">Loading, please wait...</p>
          </div>
        </div>
      `);

      $('body').append($overlay);

      // Create spinner
      const spinner = new Spinner($overlay.find('.overlay-spinner'), { size: 'lg', color: 'blue' });
      $overlay.find('.overlay-spinner').html(spinner.build());
      spinner.onMount();

      // Show overlay with fade
      $overlay.fadeIn(200);

      // Auto-hide after 2 seconds
      setTimeout(() => {
        $overlay.fadeOut(200, function() {
          $(this).remove();
        });
      }, 2000);
    });
  }

  /**
   * Helper to show toast notification
   */
  showToast(message, type, duration) {
    const toast = new Toast($('body'), {
      message: message,
      type: type,
      duration: duration
    });
    $('body').append(toast.build());
    toast.onMount();
  }

  /**
   * Helper to add code blocks
   */
  addCodeBlock($container, language, code) {
    const codeBlock = new CodeBlock($container, {
      code: code,
      language: language
    });
    $container.html(codeBlock.build());
    codeBlock.onMount();
  }

  render() {
    // Component is mostly static after mount
  }
}

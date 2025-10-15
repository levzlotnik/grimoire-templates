import { Component } from '/cringeact/core.js';
import { Card, Stack } from '/cringeact/index.js';
import { CodeBlock } from '/cringeact/index.js';
import { Button, Spinner } from '/cringeact/index.js';

/**
 * ButtonsShowcase Component
 *
 * Demonstrates all button variants, sizes, states, and special button types.
 * Each example includes live interactive buttons and code snippets.
 */
export class ButtonsShowcase extends Component {
  constructor($el, props, children = []) {
    super($el, props, children);
    this.clickCount = 0;
    this.state.isLoading = false;
  }

  build() {
    return `
      <div class="space-y-8">
        <!-- Header -->
        <div class="mb-8">
          <h1 class="text-3xl font-bold text-gray-900 mb-2">Buttons</h1>
          <p class="text-gray-600">Interactive button components with various variants, sizes, and states.</p>
        </div>

        <!-- Console Output Display -->
        <div class="console-output bg-gray-900 text-green-400 rounded-lg p-4 font-mono text-sm min-h-[100px] max-h-[200px] overflow-y-auto">
          <div class="console-content">Console output will appear here...</div>
        </div>

        <!-- Variants Section -->
        <div class="variants-section"></div>

        <!-- Sizes Section -->
        <div class="sizes-section"></div>

        <!-- States Section -->
        <div class="states-section"></div>

        <!-- Special Buttons Section -->
        <div class="special-section"></div>

        <!-- Button Groups Section -->
        <div class="groups-section"></div>

        <!-- Link Buttons Section -->
        <div class="links-section"></div>
      </div>
    `;
  }

  onMount() {
    this.createVariantsSection();
    this.createSizesSection();
    this.createStatesSection();
    this.createSpecialSection();
    this.createGroupsSection();
    this.createLinksSection();
  }

  /**
   * Log to console output display
   */
  logToConsole(message) {
    const timestamp = new Date().toLocaleTimeString();
    const $console = this.$el.find('.console-content');
    const logLine = `<div>[${timestamp}] ${message}</div>`;
    $console.append(logLine);

    // Auto-scroll to bottom
    const $consoleContainer = this.$el.find('.console-output');
    $consoleContainer.scrollTop($consoleContainer[0].scrollHeight);
  }

  /**
   * Create Variants Section
   */
  createVariantsSection() {
    const $section = this.$el.find('.variants-section');
    const card = new Card($section, { title: 'Button Variants' });
    $section.html(card.build());

    card.$body.html(`
      <div class="space-y-6">
        <!-- Primary Variant -->
        <div>
          <h4 class="text-sm font-semibold text-gray-900 mb-3">Primary</h4>
          <div class="flex flex-wrap gap-3 mb-4">
            <button class="btn-primary px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
              Primary Button
            </button>
            <button class="btn-primary px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors" disabled>
              Disabled
            </button>
          </div>
          <div class="code-primary"></div>
        </div>

        <!-- Secondary Variant -->
        <div>
          <h4 class="text-sm font-semibold text-gray-900 mb-3">Secondary</h4>
          <div class="flex flex-wrap gap-3 mb-4">
            <button class="btn-secondary px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors">
              Secondary Button
            </button>
            <button class="btn-secondary px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors" disabled>
              Disabled
            </button>
          </div>
          <div class="code-secondary"></div>
        </div>

        <!-- Danger Variant -->
        <div>
          <h4 class="text-sm font-semibold text-gray-900 mb-3">Danger</h4>
          <div class="flex flex-wrap gap-3 mb-4">
            <button class="btn-danger px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors">
              Danger Button
            </button>
            <button class="btn-danger px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors" disabled>
              Disabled
            </button>
          </div>
          <div class="code-danger"></div>
        </div>

        <!-- Success Variant -->
        <div>
          <h4 class="text-sm font-semibold text-gray-900 mb-3">Success</h4>
          <div class="flex flex-wrap gap-3 mb-4">
            <button class="btn-success px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors">
              Success Button
            </button>
            <button class="btn-success px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors" disabled>
              Disabled
            </button>
          </div>
          <div class="code-success"></div>
        </div>
      </div>
    `);

    // Add code blocks
    this.addCodeBlock(card.$body.find('.code-primary'), 'javascript', `<button class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
  Primary Button
</button>
<button class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors" disabled>
  Disabled
</button>`);

    this.addCodeBlock(card.$body.find('.code-secondary'), 'javascript', `<button class="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors">
  Secondary Button
</button>`);

    this.addCodeBlock(card.$body.find('.code-danger'), 'javascript', `<button class="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors">
  Danger Button
</button>`);

    this.addCodeBlock(card.$body.find('.code-success'), 'javascript', `<button class="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors">
  Success Button
</button>`);

    // Add click handlers
    card.$body.find('.btn-primary').first().on('click', () => {
      this.logToConsole('Primary button clicked!');
    });
    card.$body.find('.btn-secondary').first().on('click', () => {
      this.logToConsole('Secondary button clicked!');
    });
    card.$body.find('.btn-danger').first().on('click', () => {
      this.logToConsole('Danger button clicked!');
    });
    card.$body.find('.btn-success').first().on('click', () => {
      this.logToConsole('Success button clicked!');
    });
  }

  /**
   * Create Sizes Section
   */
  createSizesSection() {
    const $section = this.$el.find('.sizes-section');
    const card = new Card($section, { title: 'Button Sizes' });
    $section.html(card.build());

    card.$body.html(`
      <div class="space-y-6">
        <div class="flex flex-wrap items-center gap-3 mb-4">
          <button class="btn-sm px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm">
            Small
          </button>
          <button class="btn-md px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
            Medium (Default)
          </button>
          <button class="btn-lg px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-lg">
            Large
          </button>
        </div>
        <div class="code-sizes"></div>
      </div>
    `);

    this.addCodeBlock(card.$body.find('.code-sizes'), 'javascript', `<!-- Small -->
<button class="px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm">
  Small
</button>

<!-- Medium (Default) -->
<button class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
  Medium
</button>

<!-- Large -->
<button class="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-lg">
  Large
</button>`);

    // Add click handlers
    card.$body.find('.btn-sm').on('click', () => {
      this.logToConsole('Small button clicked!');
    });
    card.$body.find('.btn-md').on('click', () => {
      this.logToConsole('Medium button clicked!');
    });
    card.$body.find('.btn-lg').on('click', () => {
      this.logToConsole('Large button clicked!');
    });
  }

  /**
   * Create States Section
   */
  createStatesSection() {
    const $section = this.$el.find('.states-section');
    const card = new Card($section, { title: 'Button States' });
    $section.html(card.build());

    card.$body.html(`
      <div class="space-y-6">
        <!-- Disabled State -->
        <div>
          <h4 class="text-sm font-semibold text-gray-900 mb-3">Disabled State</h4>
          <div class="flex flex-wrap gap-3 mb-4">
            <button class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed disabled:text-gray-500" disabled>
              Disabled Button
            </button>
            <button class="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed" disabled>
              Disabled Secondary
            </button>
          </div>
          <div class="code-disabled"></div>
        </div>

        <!-- Loading State -->
        <div>
          <h4 class="text-sm font-semibold text-gray-900 mb-3">Loading State</h4>
          <div class="flex flex-wrap gap-3 mb-4">
            <button class="btn-loading px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors flex items-center gap-2">
              <span class="loading-spinner hidden">
                <svg class="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              </span>
              <span class="loading-text">Click to Load</span>
            </button>
          </div>
          <div class="code-loading"></div>
        </div>

        <!-- Click Counter -->
        <div>
          <h4 class="text-sm font-semibold text-gray-900 mb-3">Interactive with State</h4>
          <div class="flex flex-wrap gap-3 mb-4">
            <button class="btn-counter px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors">
              Clicked <span class="counter-value">0</span> times
            </button>
            <button class="btn-reset px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors">
              Reset Counter
            </button>
          </div>
          <div class="code-interactive"></div>
        </div>
      </div>
    `);

    this.addCodeBlock(card.$body.find('.code-disabled'), 'javascript', `<button class="px-4 py-2 bg-blue-600 text-white rounded-md disabled:bg-gray-300 disabled:cursor-not-allowed" disabled>
  Disabled Button
</button>`);

    this.addCodeBlock(card.$body.find('.code-loading'), 'javascript', `<button class="px-4 py-2 bg-blue-600 text-white rounded-md flex items-center gap-2">
  <svg class="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
  Loading...
</button>`);

    this.addCodeBlock(card.$body.find('.code-interactive'), 'javascript', `let count = 0;
button.addEventListener('click', () => {
  count++;
  console.log('Button clicked ' + count + ' times');
});`);

    // Loading button handler
    card.$body.find('.btn-loading').on('click', function() {
      const $btn = $(this);
      const $spinner = $btn.find('.loading-spinner');
      const $text = $btn.find('.loading-text');

      $btn.prop('disabled', true);
      $spinner.removeClass('hidden');
      $text.text('Loading...');

      setTimeout(() => {
        $btn.prop('disabled', false);
        $spinner.addClass('hidden');
        $text.text('Click to Load');
      }, 2000);
    });

    // Counter button handlers
    card.$body.find('.btn-counter').on('click', () => {
      this.clickCount++;
      card.$body.find('.counter-value').text(this.clickCount);
      this.logToConsole(`Counter button clicked! Count: ${this.clickCount}`);
    });

    card.$body.find('.btn-reset').on('click', () => {
      this.clickCount = 0;
      card.$body.find('.counter-value').text(this.clickCount);
      this.logToConsole('Counter reset to 0');
    });
  }

  /**
   * Create Special Buttons Section
   */
  createSpecialSection() {
    const $section = this.$el.find('.special-section');
    const card = new Card($section, { title: 'Special Buttons' });
    $section.html(card.build());

    card.$body.html(`
      <div class="space-y-6">
        <!-- Icon Buttons -->
        <div>
          <h4 class="text-sm font-semibold text-gray-900 mb-3">Icon Buttons</h4>
          <div class="flex flex-wrap gap-3 mb-4">
            <button class="btn-icon-heart p-2 text-gray-600 hover:text-red-600 hover:bg-gray-100 rounded-md transition-colors" title="Like">
              <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
            <button class="btn-icon-star p-2 text-gray-600 hover:text-yellow-600 hover:bg-gray-100 rounded-md transition-colors" title="Star">
              <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              </svg>
            </button>
            <button class="btn-icon-bell p-2 text-gray-600 hover:text-blue-600 hover:bg-gray-100 rounded-md transition-colors" title="Notifications">
              <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </button>
            <button class="btn-icon-settings p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors" title="Settings">
              <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
          </div>
          <div class="code-icon"></div>
        </div>

        <!-- Buttons with Icons and Text -->
        <div>
          <h4 class="text-sm font-semibold text-gray-900 mb-3">Buttons with Icons</h4>
          <div class="flex flex-wrap gap-3 mb-4">
            <button class="btn-download flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
              <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download
            </button>
            <button class="btn-upload flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors">
              <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
              Upload
            </button>
            <button class="btn-delete flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors">
              <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Delete
            </button>
          </div>
          <div class="code-icon-text"></div>
        </div>
      </div>
    `);

    this.addCodeBlock(card.$body.find('.code-icon'), 'javascript', `<button class="p-2 text-gray-600 hover:text-red-600 hover:bg-gray-100 rounded-md transition-colors">
  <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <!-- Heart icon -->
  </svg>
</button>`);

    this.addCodeBlock(card.$body.find('.code-icon-text'), 'javascript', `<button class="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
  <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <!-- Download icon -->
  </svg>
  Download
</button>`);

    // Add click handlers for icon buttons
    card.$body.find('.btn-icon-heart').on('click', () => {
      this.logToConsole('Heart/Like button clicked!');
    });
    card.$body.find('.btn-icon-star').on('click', () => {
      this.logToConsole('Star button clicked!');
    });
    card.$body.find('.btn-icon-bell').on('click', () => {
      this.logToConsole('Notifications button clicked!');
    });
    card.$body.find('.btn-icon-settings').on('click', () => {
      this.logToConsole('Settings button clicked!');
    });
    card.$body.find('.btn-download').on('click', () => {
      this.logToConsole('Download initiated...');
    });
    card.$body.find('.btn-upload').on('click', () => {
      this.logToConsole('Upload initiated...');
    });
    card.$body.find('.btn-delete').on('click', () => {
      this.logToConsole('Delete action triggered!');
    });
  }

  /**
   * Create Button Groups Section
   */
  createGroupsSection() {
    const $section = this.$el.find('.groups-section');
    const card = new Card($section, { title: 'Button Groups' });
    $section.html(card.build());

    card.$body.html(`
      <div class="space-y-6">
        <!-- Solid Button Group -->
        <div>
          <h4 class="text-sm font-semibold text-gray-900 mb-3">Solid Button Group</h4>
          <div class="mb-4">
            <div class="inline-flex rounded-md shadow-sm">
              <button class="btn-group-left px-4 py-2 bg-blue-600 text-white rounded-l-md hover:bg-blue-700 transition-colors border-r border-blue-500">
                Left
              </button>
              <button class="btn-group-center px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 transition-colors border-r border-blue-500">
                Center
              </button>
              <button class="btn-group-right px-4 py-2 bg-blue-600 text-white rounded-r-md hover:bg-blue-700 transition-colors">
                Right
              </button>
            </div>
          </div>
          <div class="code-group-solid"></div>
        </div>

        <!-- Icon Button Group -->
        <div>
          <h4 class="text-sm font-semibold text-gray-900 mb-3">Icon Button Group</h4>
          <div class="mb-4">
            <div class="inline-flex rounded-md shadow-sm">
              <button class="btn-edit p-2 border border-gray-300 rounded-l-md hover:bg-gray-50 transition-colors" title="Edit">
                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
              <button class="btn-trash p-2 border-t border-b border-gray-300 hover:bg-gray-50 transition-colors" title="Delete">
                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
              <button class="btn-more p-2 border border-gray-300 rounded-r-md hover:bg-gray-50 transition-colors" title="More">
                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                </svg>
              </button>
            </div>
          </div>
          <div class="code-group-icon"></div>
        </div>

        <!-- Segmented Control -->
        <div>
          <h4 class="text-sm font-semibold text-gray-900 mb-3">Segmented Control</h4>
          <div class="mb-4">
            <div class="inline-flex rounded-md bg-gray-100 p-1">
              <button class="btn-seg-list px-4 py-2 rounded-md bg-white text-gray-900 shadow-sm transition-all">
                List
              </button>
              <button class="btn-seg-grid px-4 py-2 rounded-md text-gray-600 hover:text-gray-900 transition-all">
                Grid
              </button>
              <button class="btn-seg-card px-4 py-2 rounded-md text-gray-600 hover:text-gray-900 transition-all">
                Card
              </button>
            </div>
          </div>
          <div class="code-group-seg"></div>
        </div>
      </div>
    `);

    this.addCodeBlock(card.$body.find('.code-group-solid'), 'javascript', `<div class="inline-flex rounded-md shadow-sm">
  <button class="px-4 py-2 bg-blue-600 text-white rounded-l-md hover:bg-blue-700 border-r border-blue-500">
    Left
  </button>
  <button class="px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 border-r border-blue-500">
    Center
  </button>
  <button class="px-4 py-2 bg-blue-600 text-white rounded-r-md hover:bg-blue-700">
    Right
  </button>
</div>`);

    this.addCodeBlock(card.$body.find('.code-group-icon'), 'javascript', `<div class="inline-flex rounded-md shadow-sm">
  <button class="p-2 border border-gray-300 rounded-l-md hover:bg-gray-50">
    <!-- Edit Icon -->
  </button>
  <button class="p-2 border-t border-b border-gray-300 hover:bg-gray-50">
    <!-- Delete Icon -->
  </button>
  <button class="p-2 border border-gray-300 rounded-r-md hover:bg-gray-50">
    <!-- More Icon -->
  </button>
</div>`);

    this.addCodeBlock(card.$body.find('.code-group-seg'), 'javascript', `<div class="inline-flex rounded-md bg-gray-100 p-1">
  <button class="px-4 py-2 rounded-md bg-white text-gray-900 shadow-sm">
    List
  </button>
  <button class="px-4 py-2 rounded-md text-gray-600 hover:text-gray-900">
    Grid
  </button>
  <button class="px-4 py-2 rounded-md text-gray-600 hover:text-gray-900">
    Card
  </button>
</div>`);

    // Add click handlers
    card.$body.find('.btn-group-left').on('click', () => {
      this.logToConsole('Button group: Left selected');
    });
    card.$body.find('.btn-group-center').on('click', () => {
      this.logToConsole('Button group: Center selected');
    });
    card.$body.find('.btn-group-right').on('click', () => {
      this.logToConsole('Button group: Right selected');
    });
    card.$body.find('.btn-edit').on('click', () => {
      this.logToConsole('Icon group: Edit clicked');
    });
    card.$body.find('.btn-trash').on('click', () => {
      this.logToConsole('Icon group: Delete clicked');
    });
    card.$body.find('.btn-more').on('click', () => {
      this.logToConsole('Icon group: More clicked');
    });

    // Segmented control handlers
    const $segButtons = card.$body.find('[class*="btn-seg-"]');
    $segButtons.on('click', function() {
      $segButtons.removeClass('bg-white text-gray-900 shadow-sm').addClass('text-gray-600');
      $(this).removeClass('text-gray-600').addClass('bg-white text-gray-900 shadow-sm');
      const view = $(this).text().trim();
      card.$el.closest('.buttons-showcase').find('.console-content').append(
        `<div>[${new Date().toLocaleTimeString()}] Segmented control: ${view} view selected</div>`
      );
    });
  }

  /**
   * Create Link Buttons Section
   */
  createLinksSection() {
    const $section = this.$el.find('.links-section');
    const card = new Card($section, { title: 'Link Buttons' });
    $section.html(card.build());

    card.$body.html(`
      <div class="space-y-6">
        <div>
          <h4 class="text-sm font-semibold text-gray-900 mb-3">Styled Links as Buttons</h4>
          <div class="flex flex-wrap gap-3 mb-4">
            <a href="#" class="link-btn-primary inline-block px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors no-underline">
              Link Primary
            </a>
            <a href="#" class="link-btn-secondary inline-block px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors no-underline">
              Link Secondary
            </a>
            <a href="#" class="link-btn-text text-blue-600 hover:text-blue-800 underline">
              Simple Link
            </a>
          </div>
          <div class="code-links"></div>
        </div>
      </div>
    `);

    this.addCodeBlock(card.$body.find('.code-links'), 'javascript', `<!-- Link styled as button -->
<a href="#" class="inline-block px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 no-underline">
  Link Primary
</a>

<!-- Link with border -->
<a href="#" class="inline-block px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 no-underline">
  Link Secondary
</a>

<!-- Simple text link -->
<a href="#" class="text-blue-600 hover:text-blue-800 underline">
  Simple Link
</a>`);

    // Add click handlers (prevent navigation)
    card.$body.find('.link-btn-primary').on('click', (e) => {
      e.preventDefault();
      this.logToConsole('Link Primary clicked (navigation prevented)');
    });
    card.$body.find('.link-btn-secondary').on('click', (e) => {
      e.preventDefault();
      this.logToConsole('Link Secondary clicked (navigation prevented)');
    });
    card.$body.find('.link-btn-text').on('click', (e) => {
      e.preventDefault();
      this.logToConsole('Simple link clicked (navigation prevented)');
    });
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

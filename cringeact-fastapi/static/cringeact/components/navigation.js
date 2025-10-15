import { Component } from '../core.js';

/**
 * @typedef {Object} NavigationItem
 * @property {string} name - Display name of the navigation link
 * @property {string} href - URL/path for the navigation link
 */

/**
 * @typedef {Object} NavigationProps
 * @property {NavigationItem[]} items - Array of navigation items
 * @property {string} [title=''] - Optional title/brand text
 * @property {string} [className=''] - Additional CSS classes
 */

/**
 * Navigation component with active link highlighting
 *
 * Features:
 * - Highlights active link based on current URL (window.location.pathname)
 * - Responsive design with Tailwind classes
 * - Proper accessibility with semantic HTML
 */
export class Navigation extends Component {
  /**
   * @param {jQuery} $el
   * @param {NavigationProps} props
   */
  constructor($el, props, children = []) {
    super($el, props, children);
    this.$links = this.$el.find('.nav-link');
  }

  build() {
    const { items = [], title = '', className = '' } = this.props;

    const linksHtml = items.map(item => {
      const isActive = window.location.pathname === item.href;
      const activeClasses = isActive
        ? 'border-indigo-500 text-gray-900'
        : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700';

      return `
        <a
          href="${item.href}"
          class="nav-link inline-flex items-center border-b-2 px-1 pt-1 text-sm font-medium ${activeClasses}"
          data-href="${item.href}"
        >
          ${item.name}
        </a>
      `;
    }).join('');

    return `
      <nav class="bg-white shadow ${className}">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="flex h-16 justify-between">
            <div class="flex">
              ${title ? `
                <div class="flex flex-shrink-0 items-center">
                  <h1 class="text-xl font-bold text-gray-900">${title}</h1>
                </div>
              ` : ''}
              <div class="hidden sm:ml-6 sm:flex sm:space-x-8">
                ${linksHtml}
              </div>
            </div>
          </div>
        </div>
      </nav>
    `;
  }

  onMount() {
    // Update active state on navigation
    this.$links.on('click', (e) => {
      const $link = $(e.currentTarget);
      const href = $link.data('href');

      // Update active states
      this.updateActiveLink(href);
    });

    // Listen for popstate (browser back/forward)
    $(window).on('popstate', () => {
      this.updateActiveLink(window.location.pathname);
    });
  }

  render() {
    // Re-render can update active states if needed
    if (this.state.currentPath) {
      this.updateActiveLink(this.state.currentPath);
    }
  }

  /**
   * Update active link styling based on current path
   * @param {string} currentPath - Current URL path
   */
  updateActiveLink(currentPath) {
    this.$links.each((index, element) => {
      const $link = $(element);
      const href = $link.data('href');
      const isActive = href === currentPath;

      if (isActive) {
        $link
          .removeClass('border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700')
          .addClass('border-indigo-500 text-gray-900');
      } else {
        $link
          .removeClass('border-indigo-500 text-gray-900')
          .addClass('border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700');
      }
    });
  }
}


/**
 * @typedef {Object} TabItem
 * @property {string} name - Display name of the tab
 * @property {string} id - Unique identifier for the tab
 */

/**
 * @typedef {Object} TabsProps
 * @property {TabItem[]} tabs - Array of tab items
 * @property {string} [activeTab=''] - ID of the initially active tab
 * @property {string} [className=''] - Additional CSS classes
 */

/**
 * Tabs component for switching between different views
 *
 * Simple implementation with click handling and active state management.
 */
export class Tabs extends Component {
  /**
   * @param {jQuery} $el
   * @param {TabsProps} props
   */
  constructor($el, props, children = []) {
    super($el, props, children);
    this.$tabs = this.$el.find('.tab-item');
    this.click_listeners = [];
    this.state.activeTab = props.activeTab || (props.tabs && props.tabs[0] ? props.tabs[0].id : '');
  }

  build() {
    const { tabs = [], className = '' } = this.props;
    const activeTab = this.state.activeTab;

    const tabsHtml = tabs.map(tab => {
      const isActive = tab.id === activeTab;
      const activeClasses = isActive
        ? 'border-indigo-500 text-indigo-600'
        : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700';

      return `
        <button
          class="tab-item whitespace-nowrap border-b-2 px-4 py-2 text-sm font-medium ${activeClasses}"
          data-tab-id="${tab.id}"
        >
          ${tab.name}
        </button>
      `;
    }).join('');

    return `
      <div class="${className}">
        <div class="border-b border-gray-200">
          <nav class="-mb-px flex space-x-8" aria-label="Tabs">
            ${tabsHtml}
          </nav>
        </div>
      </div>
    `;
  }

  onMount() {
    this.$tabs.on('click', (e) => {
      const $tab = $(e.currentTarget);
      const tabId = $tab.data('tab-id');

      this.setState({ activeTab: tabId });
      this.click_listeners.forEach(fn => fn(tabId));
    });
  }

  render() {
    this.$tabs.each((index, element) => {
      const $tab = $(element);
      const tabId = $tab.data('tab-id');
      const isActive = tabId === this.state.activeTab;

      if (isActive) {
        $tab
          .removeClass('border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700')
          .addClass('border-indigo-500 text-indigo-600');
      } else {
        $tab
          .removeClass('border-indigo-500 text-indigo-600')
          .addClass('border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700');
      }
    });
  }

  /**
   * Register a click handler for tab changes
   * @param {Function} fn - Click handler function (receives tab ID)
   */
  addClickListener(fn) {
    this.click_listeners.push(fn);
  }

  /**
   * Get currently active tab ID
   * @returns {string}
   */
  getActiveTab() {
    return this.state.activeTab;
  }
}


/**
 * @typedef {Object} BreadcrumbItem
 * @property {string} name - Display name of the breadcrumb
 * @property {string} [href] - Optional URL/path (if omitted, renders as text)
 */

/**
 * @typedef {Object} BreadcrumbProps
 * @property {BreadcrumbItem[]} items - Array of breadcrumb items
 * @property {string} [className=''] - Additional CSS classes
 */

/**
 * Breadcrumb component for hierarchical navigation
 *
 * Simple implementation showing current location in the site hierarchy.
 */
export class Breadcrumb extends Component {
  /**
   * @param {jQuery} $el
   * @param {BreadcrumbProps} props
   */
  constructor($el, props, children = []) {
    super($el, props, children);
  }

  build() {
    const { items = [], className = '' } = this.props;

    const breadcrumbsHtml = items.map((item, index) => {
      const isLast = index === items.length - 1;
      const separator = !isLast ? `
        <svg class="h-5 w-5 flex-shrink-0 text-gray-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path fill-rule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clip-rule="evenodd" />
        </svg>
      ` : '';

      if (item.href && !isLast) {
        return `
          <li class="flex items-center">
            <a href="${item.href}" class="text-sm font-medium text-gray-500 hover:text-gray-700">
              ${item.name}
            </a>
            ${separator}
          </li>
        `;
      } else {
        return `
          <li class="flex items-center">
            <span class="text-sm font-medium ${isLast ? 'text-gray-700' : 'text-gray-500'}">
              ${item.name}
            </span>
            ${separator}
          </li>
        `;
      }
    }).join('');

    return `
      <nav class="flex ${className}" aria-label="Breadcrumb">
        <ol class="flex items-center space-x-2">
          ${breadcrumbsHtml}
        </ol>
      </nav>
    `;
  }

  onMount() {
    // Breadcrumbs are typically static, no special event handling needed
  }

  render() {
    // If items change via state, rebuild the breadcrumbs
    if (this.state.items) {
      const newProps = { ...this.props, items: this.state.items };
      this.$el.html(this.buildWithProps(newProps));
    }
  }

  /**
   * Helper to rebuild with different items
   * @param {BreadcrumbProps} newProps
   * @returns {string}
   */
  buildWithProps(newProps) {
    const { items = [], className = '' } = newProps;

    const breadcrumbsHtml = items.map((item, index) => {
      const isLast = index === items.length - 1;
      const separator = !isLast ? `
        <svg class="h-5 w-5 flex-shrink-0 text-gray-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path fill-rule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clip-rule="evenodd" />
        </svg>
      ` : '';

      if (item.href && !isLast) {
        return `
          <li class="flex items-center">
            <a href="${item.href}" class="text-sm font-medium text-gray-500 hover:text-gray-700">
              ${item.name}
            </a>
            ${separator}
          </li>
        `;
      } else {
        return `
          <li class="flex items-center">
            <span class="text-sm font-medium ${isLast ? 'text-gray-700' : 'text-gray-500'}">
              ${item.name}
            </span>
            ${separator}
          </li>
        `;
      }
    }).join('');

    return `
      <nav class="flex ${className}" aria-label="Breadcrumb">
        <ol class="flex items-center space-x-2">
          ${breadcrumbsHtml}
        </ol>
      </nav>
    `;
  }
}

import { Component } from '/cringeact/core.js';
import { Navigation, Tabs, Breadcrumb } from '/cringeact/components/navigation.js';

/**
 * Navigation Showcase Component
 * Demonstrates all navigation components including horizontal nav, tabs, and breadcrumbs
 */
export class NavigationShowcase extends Component {
  constructor($el, props, children = []) {
    super($el, props, children);

    // State for different navigation examples
    this.state = {
      activeTab: 'tab1',
      currentBreadcrumb: ['Home', 'Components', 'Navigation'],
      currentPage: 1,
      verticalActiveTab: 'overview'
    };

    // Initialize child components after build() runs
    this.initializeComponents();
  }

  initializeComponents() {
    // Horizontal Navigation Bar
    this.horizontalNav = new Navigation(this.$el.find('.nav-horizontal'), {
      title: 'MyApp',
      items: [
        { name: 'Dashboard', href: '/dashboard' },
        { name: 'Projects', href: '/projects' },
        { name: 'Team', href: '/team' },
        { name: 'Reports', href: '/reports' }
      ],
      className: 'mb-4'
    });

    // Tab Navigation
    this.tabsComponent = new Tabs(this.$el.find('.tabs-main'), {
      tabs: [
        { name: 'Tab 1', id: 'tab1' },
        { name: 'Tab 2', id: 'tab2' },
        { name: 'Tab 3', id: 'tab3' }
      ],
      activeTab: this.state.activeTab
    });

    // Add click listener to tabs
    this.tabsComponent.addClickListener((tabId) => {
      this.state.activeTab = tabId;
      this.updateTabContent();
    });

    // Breadcrumb Navigation
    this.breadcrumb = new Breadcrumb(this.$el.find('.breadcrumb-main'), {
      items: this.state.currentBreadcrumb.map((name, index) => ({
        name,
        href: index < this.state.currentBreadcrumb.length - 1 ? `#${name.toLowerCase()}` : undefined
      }))
    });

    // Vertical Tab Navigation (settings style)
    this.verticalTabs = new Tabs(this.$el.find('.tabs-vertical'), {
      tabs: [
        { name: 'Overview', id: 'overview' },
        { name: 'Settings', id: 'settings' },
        { name: 'Security', id: 'security' },
        { name: 'Notifications', id: 'notifications' }
      ],
      activeTab: this.state.verticalActiveTab,
      className: 'vertical-tabs'
    });

    // Add click listener to vertical tabs
    this.verticalTabs.addClickListener((tabId) => {
      this.state.verticalActiveTab = tabId;
      this.updateVerticalTabContent();
    });

    // Pill-style tabs
    this.pillTabs = new Tabs(this.$el.find('.tabs-pills'), {
      tabs: [
        { name: 'All', id: 'all' },
        { name: 'Active', id: 'active' },
        { name: 'Archived', id: 'archived' }
      ],
      activeTab: 'all',
      className: 'pill-tabs'
    });

    this.pillTabs.addClickListener((tabId) => {
      this.$el.find('.pill-content').text(`Showing ${tabId} items`);
    });
  }

  build() {
    return `
      <div class="space-y-8">
        <!-- Header -->
        <div class="mb-8">
          <h2 class="text-3xl font-bold text-gray-900 mb-2">Navigation Showcase</h2>
          <p class="text-gray-600">Demonstrating navigation bars, tabs, breadcrumbs, and other navigation patterns</p>
        </div>

        <!-- Horizontal Navigation Bar -->
        <section class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div class="p-6 border-b border-gray-200">
            <h3 class="text-xl font-semibold text-gray-900 mb-2">Horizontal Navigation Bar</h3>
            <p class="text-sm text-gray-600">Top navigation bar with active state highlighting</p>
          </div>

          <div class="nav-horizontal"></div>

          <div class="p-6 bg-gray-50">
            <h4 class="text-sm font-semibold text-gray-700 mb-2">Usage Example:</h4>
            <pre class="text-xs text-gray-600 overflow-x-auto"><code>const nav = new Navigation($el, {
  title: 'MyApp',
  items: [
    { name: 'Dashboard', href: '/dashboard' },
    { name: 'Projects', href: '/projects' },
    { name: 'Team', href: '/team' }
  ]
});</code></pre>
          </div>
        </section>

        <!-- Tab Navigation -->
        <section class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 class="text-xl font-semibold text-gray-900 mb-2">Tab Navigation</h3>
          <p class="text-sm text-gray-600 mb-6">Switch between different content panels with tabs</p>

          <div class="tabs-main mb-4"></div>

          <div class="tab-content-container p-6 bg-gray-50 rounded-lg border border-gray-200">
            <div class="tab-content">
              <h4 class="text-lg font-semibold text-gray-900 mb-2">Tab 1 Content</h4>
              <p class="text-sm text-gray-600">
                This is the content for Tab 1. Click on different tabs above to see the content change.
              </p>
              <ul class="mt-3 space-y-1 text-sm text-gray-600">
                <li>• Feature A of Tab 1</li>
                <li>• Feature B of Tab 1</li>
                <li>• Feature C of Tab 1</li>
              </ul>
            </div>
          </div>

          <div class="mt-6 p-4 bg-gray-50 rounded-md">
            <h4 class="text-sm font-semibold text-gray-700 mb-2">Usage Example:</h4>
            <pre class="text-xs text-gray-600 overflow-x-auto"><code>const tabs = new Tabs($el, {
  tabs: [
    { name: 'Tab 1', id: 'tab1' },
    { name: 'Tab 2', id: 'tab2' }
  ],
  activeTab: 'tab1'
});

tabs.addClickListener((tabId) => {
  console.log('Active tab:', tabId);
});</code></pre>
          </div>
        </section>

        <!-- Breadcrumb Navigation -->
        <section class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 class="text-xl font-semibold text-gray-900 mb-2">Breadcrumb Navigation</h3>
          <p class="text-sm text-gray-600 mb-6">Hierarchical navigation trail showing current location</p>

          <div class="breadcrumb-main mb-4"></div>

          <div class="flex gap-2 flex-wrap">
            <button class="btn-breadcrumb px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700" data-path="Home">
              Home
            </button>
            <button class="btn-breadcrumb px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700" data-path="Home,Components">
              + Components
            </button>
            <button class="btn-breadcrumb px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700" data-path="Home,Components,Navigation">
              + Navigation
            </button>
            <button class="btn-breadcrumb px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700" data-path="Home,Components,Navigation,Examples">
              + Examples
            </button>
          </div>

          <div class="mt-6 p-4 bg-gray-50 rounded-md">
            <h4 class="text-sm font-semibold text-gray-700 mb-2">Usage Example:</h4>
            <pre class="text-xs text-gray-600 overflow-x-auto"><code>const breadcrumb = new Breadcrumb($el, {
  items: [
    { name: 'Home', href: '/' },
    { name: 'Components', href: '/components' },
    { name: 'Navigation' } // Last item without href
  ]
});</code></pre>
          </div>
        </section>

        <!-- Vertical Tab Navigation -->
        <section class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 class="text-xl font-semibold text-gray-900 mb-2">Vertical Tab Navigation</h3>
          <p class="text-sm text-gray-600 mb-6">Sidebar-style navigation with vertical tabs (styled as vertical list)</p>

          <div class="flex gap-6">
            <div class="w-48 flex-shrink-0">
              <div class="tabs-vertical"></div>
            </div>

            <div class="flex-1">
              <div class="vertical-tab-content p-6 bg-gray-50 rounded-lg border border-gray-200">
                <h4 class="text-lg font-semibold text-gray-900 mb-2">Overview</h4>
                <p class="text-sm text-gray-600">
                  This is the overview section. Select different tabs on the left to see content change.
                </p>
                <div class="mt-4 space-y-2 text-sm text-gray-600">
                  <div class="flex items-center gap-2">
                    <div class="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>Status: Active</span>
                  </div>
                  <div class="flex items-center gap-2">
                    <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span>Users: 1,234</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="mt-6 p-4 bg-gray-50 rounded-md">
            <h4 class="text-sm font-semibold text-gray-700 mb-2">Note:</h4>
            <p class="text-xs text-gray-600">
              Vertical tabs can be styled using CSS to display vertically. The Tabs component is flexible enough to support different layouts.
            </p>
          </div>
        </section>

        <!-- Pill-style Tabs -->
        <section class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 class="text-xl font-semibold text-gray-900 mb-2">Pill-style Tabs</h3>
          <p class="text-sm text-gray-600 mb-6">Alternative tab style with rounded pill appearance (using custom CSS)</p>

          <div class="tabs-pills mb-4"></div>

          <div class="pill-content p-4 bg-gray-50 rounded-lg border border-gray-200 text-sm text-gray-600">
            Showing all items
          </div>

          <div class="mt-6 p-4 bg-gray-50 rounded-md">
            <h4 class="text-sm font-semibold text-gray-700 mb-2">Note:</h4>
            <p class="text-xs text-gray-600">
              Pill-style tabs can be created by adding custom CSS classes to override the default border-bottom style.
            </p>
          </div>
        </section>

        <!-- Pagination -->
        <section class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 class="text-xl font-semibold text-gray-900 mb-2">Pagination</h3>
          <p class="text-sm text-gray-600 mb-6">Navigate through multiple pages of content</p>

          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <button class="btn-prev-page px-4 py-2 border border-gray-300 rounded-md text-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed">
                Previous
              </button>

              <button class="btn-page px-3 py-2 rounded-md text-sm" data-page="1">1</button>
              <button class="btn-page px-3 py-2 rounded-md text-sm" data-page="2">2</button>
              <button class="btn-page px-3 py-2 rounded-md text-sm" data-page="3">3</button>
              <button class="btn-page px-3 py-2 rounded-md text-sm" data-page="4">4</button>
              <button class="btn-page px-3 py-2 rounded-md text-sm" data-page="5">5</button>

              <button class="btn-next-page px-4 py-2 border border-gray-300 rounded-md text-sm hover:bg-gray-50">
                Next
              </button>
            </div>

            <span class="page-info text-sm text-gray-700">Page 1 of 5</span>
          </div>

          <div class="mt-6 p-4 bg-gray-50 rounded-md">
            <h4 class="text-sm font-semibold text-gray-700 mb-2">Usage Example:</h4>
            <pre class="text-xs text-gray-600 overflow-x-auto"><code>// Simple pagination with jQuery
$('.btn-page').on('click', (e) => {
  const page = $(e.target).data('page');
  updatePage(page);
});</code></pre>
          </div>
        </section>

        <!-- Navigation with Icons -->
        <section class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 class="text-xl font-semibold text-gray-900 mb-2">Navigation Patterns</h3>
          <p class="text-sm text-gray-600 mb-6">Common navigation patterns and best practices</p>

          <div class="space-y-4">
            <div class="p-4 border border-gray-200 rounded-lg">
              <h4 class="text-sm font-semibold text-gray-900 mb-2">Sticky Navigation</h4>
              <p class="text-xs text-gray-600">Use <code class="px-1 py-0.5 bg-gray-100 rounded">position: sticky</code> with <code class="px-1 py-0.5 bg-gray-100 rounded">top-0</code> to keep navigation visible while scrolling.</p>
            </div>

            <div class="p-4 border border-gray-200 rounded-lg">
              <h4 class="text-sm font-semibold text-gray-900 mb-2">Mobile Navigation</h4>
              <p class="text-xs text-gray-600">Consider using a hamburger menu for mobile devices. Toggle visibility with a button and slide-in drawer.</p>
            </div>

            <div class="p-4 border border-gray-200 rounded-lg">
              <h4 class="text-sm font-semibold text-gray-900 mb-2">Dropdown Menus</h4>
              <p class="text-xs text-gray-600">For complex navigation, implement dropdown menus that appear on hover or click for nested navigation items.</p>
            </div>

            <div class="p-4 border border-gray-200 rounded-lg">
              <h4 class="text-sm font-semibold text-gray-900 mb-2">Active State</h4>
              <p class="text-xs text-gray-600">Always highlight the current page in navigation to help users understand their location in the site.</p>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  onMount() {
    // Update initial tab content
    this.updateTabContent();
    this.updateVerticalTabContent();

    // Breadcrumb navigation
    this.$el.on('click', '.btn-breadcrumb', (e) => {
      const path = $(e.currentTarget).data('path').split(',');
      this.updateBreadcrumb(path);
    });

    // Pagination handlers
    this.updatePagination();

    this.$el.on('click', '.btn-page', (e) => {
      const page = parseInt($(e.currentTarget).data('page'));
      this.state.currentPage = page;
      this.updatePagination();
    });

    this.$el.on('click', '.btn-prev-page', () => {
      if (this.state.currentPage > 1) {
        this.state.currentPage--;
        this.updatePagination();
      }
    });

    this.$el.on('click', '.btn-next-page', () => {
      if (this.state.currentPage < 5) {
        this.state.currentPage++;
        this.updatePagination();
      }
    });

    // Add custom styles for vertical and pill tabs
    this.addCustomStyles();
  }

  render() {
    // Component handles its own rendering through state updates
  }

  /**
   * Update tab content based on active tab
   */
  updateTabContent() {
    const contentMap = {
      tab1: {
        title: 'Tab 1 Content',
        description: 'This is the content for Tab 1. Click on different tabs above to see the content change.',
        features: ['Feature A of Tab 1', 'Feature B of Tab 1', 'Feature C of Tab 1']
      },
      tab2: {
        title: 'Tab 2 Content',
        description: 'Welcome to Tab 2! This demonstrates how tab content can be dynamically switched.',
        features: ['Advanced feature X', 'Integration with Y', 'Support for Z']
      },
      tab3: {
        title: 'Tab 3 Content',
        description: 'Tab 3 shows additional information and demonstrates the flexibility of the tab system.',
        features: ['Analytics dashboard', 'User management', 'Settings configuration']
      }
    };

    const content = contentMap[this.state.activeTab];
    const featuresHtml = content.features.map(f => `<li>• ${f}</li>`).join('');

    this.$el.find('.tab-content').html(`
      <h4 class="text-lg font-semibold text-gray-900 mb-2">${content.title}</h4>
      <p class="text-sm text-gray-600">${content.description}</p>
      <ul class="mt-3 space-y-1 text-sm text-gray-600">${featuresHtml}</ul>
    `);
  }

  /**
   * Update vertical tab content based on active tab
   */
  updateVerticalTabContent() {
    const contentMap = {
      overview: {
        title: 'Overview',
        description: 'This is the overview section. Select different tabs on the left to see content change.',
        stats: [
          { label: 'Status', value: 'Active', color: 'green' },
          { label: 'Users', value: '1,234', color: 'blue' }
        ]
      },
      settings: {
        title: 'Settings',
        description: 'Configure your application settings and preferences here.',
        stats: [
          { label: 'Theme', value: 'Light', color: 'yellow' },
          { label: 'Language', value: 'English', color: 'purple' }
        ]
      },
      security: {
        title: 'Security',
        description: 'Manage security settings, passwords, and authentication options.',
        stats: [
          { label: '2FA', value: 'Enabled', color: 'green' },
          { label: 'Last Login', value: '2 hours ago', color: 'gray' }
        ]
      },
      notifications: {
        title: 'Notifications',
        description: 'Control how and when you receive notifications.',
        stats: [
          { label: 'Email', value: 'Enabled', color: 'blue' },
          { label: 'Push', value: 'Disabled', color: 'red' }
        ]
      }
    };

    const content = contentMap[this.state.verticalActiveTab];
    const statsHtml = content.stats.map(s => `
      <div class="flex items-center gap-2">
        <div class="w-2 h-2 bg-${s.color}-500 rounded-full"></div>
        <span>${s.label}: ${s.value}</span>
      </div>
    `).join('');

    this.$el.find('.vertical-tab-content').html(`
      <h4 class="text-lg font-semibold text-gray-900 mb-2">${content.title}</h4>
      <p class="text-sm text-gray-600">${content.description}</p>
      <div class="mt-4 space-y-2 text-sm text-gray-600">${statsHtml}</div>
    `);
  }

  /**
   * Update breadcrumb navigation
   */
  updateBreadcrumb(path) {
    this.state.currentBreadcrumb = path;

    // Rebuild breadcrumb component
    const items = path.map((name, index) => ({
      name,
      href: index < path.length - 1 ? `#${name.toLowerCase()}` : undefined
    }));

    this.breadcrumb = new Breadcrumb(this.$el.find('.breadcrumb-main'), {
      items
    });
  }

  /**
   * Update pagination display
   */
  updatePagination() {
    const currentPage = this.state.currentPage;

    // Update page buttons
    this.$el.find('.btn-page').each((index, el) => {
      const $btn = $(el);
      const page = $btn.data('page');

      if (page === currentPage) {
        $btn.removeClass('border border-gray-300 hover:bg-gray-50')
           .addClass('bg-blue-600 text-white');
      } else {
        $btn.removeClass('bg-blue-600 text-white')
           .addClass('border border-gray-300 hover:bg-gray-50');
      }
    });

    // Update prev/next buttons
    this.$el.find('.btn-prev-page').prop('disabled', currentPage === 1);
    this.$el.find('.btn-next-page').prop('disabled', currentPage === 5);

    // Update page info
    this.$el.find('.page-info').text(`Page ${currentPage} of 5`);
  }

  /**
   * Add custom styles for vertical and pill tabs
   */
  addCustomStyles() {
    // Vertical tabs style
    const $verticalTabs = this.$el.find('.vertical-tabs nav');
    $verticalTabs.removeClass('flex space-x-8 -mb-px')
                 .addClass('flex flex-col space-y-1');

    $verticalTabs.find('.tab-item').each((index, el) => {
      $(el).removeClass('border-b-2 px-4 py-2')
           .addClass('border-l-4 px-4 py-2 text-left w-full');
    });

    // Pill tabs style
    const $pillTabs = this.$el.find('.pill-tabs nav');
    $pillTabs.find('.tab-item').each((index, el) => {
      const $tab = $(el);
      const isActive = $tab.hasClass('border-indigo-500');

      $tab.removeClass('border-b-2 border-indigo-500 border-transparent')
          .addClass('rounded-full px-4');

      if (isActive) {
        $tab.addClass('bg-indigo-600 text-white');
      } else {
        $tab.addClass('bg-gray-100 text-gray-700 hover:bg-gray-200');
      }
    });

    // Override pill tabs render to maintain pill style
    const originalPillRender = this.pillTabs.render.bind(this.pillTabs);
    this.pillTabs.render = () => {
      originalPillRender();

      this.$el.find('.pill-tabs .tab-item').each((index, el) => {
        const $tab = $(el);
        const tabId = $tab.data('tab-id');
        const isActive = tabId === this.pillTabs.state.activeTab;

        $tab.removeClass('border-b-2 border-indigo-500 border-transparent text-indigo-600 text-gray-500 bg-indigo-600 bg-gray-100 text-white text-gray-700')
            .addClass('rounded-full px-4');

        if (isActive) {
          $tab.addClass('bg-indigo-600 text-white');
        } else {
          $tab.addClass('bg-gray-100 text-gray-700 hover:bg-gray-200');
        }
      });
    };
  }
}

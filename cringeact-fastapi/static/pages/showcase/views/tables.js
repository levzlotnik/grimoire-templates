import { Component } from '/cringeact/core.js';
import { Table, Card } from '/cringeact/index.js';

/**
 * TablesShowcase - Demonstrates various table configurations and features
 *
 * Features demonstrated:
 * - Basic table with static data
 * - Custom column rendering (status badges, formatted values)
 * - Row actions (edit, delete buttons)
 * - Sortable columns
 * - Pagination
 * - Empty state
 * - Row click handlers
 * - Dynamic data updates (add/remove rows)
 * - Responsive design
 */
export class TablesShowcase extends Component {
  constructor($el, props, children = []) {
    super($el, props, children);

    // Sample data for demonstrations
    this.sampleUsers = [
      { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'active', joined: '2024-01-15' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Editor', status: 'active', joined: '2024-02-20' },
      { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'Viewer', status: 'inactive', joined: '2024-03-10' },
      { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'Editor', status: 'pending', joined: '2024-04-05' },
      { id: 5, name: 'Charlie Wilson', email: 'charlie@example.com', role: 'Viewer', status: 'active', joined: '2024-05-12' }
    ];

    this.state = {
      basicTableData: [...this.sampleUsers],
      sortableTableData: [...this.sampleUsers],
      actionTableData: [...this.sampleUsers],
      sortField: 'name',
      sortDirection: 'asc',
      currentPage: 1,
      itemsPerPage: 3,
      searchQuery: ''
    };

    // Initialize tables after build() runs
    this.initializeTables();
  }

  initializeTables() {
    // Basic Table
    this.basicTable = new Table(this.$el.find('.basic-table'), {
      columns: [
        { key: 'id', label: 'ID' },
        { key: 'name', label: 'Name' },
        { key: 'email', label: 'Email' },
        { key: 'role', label: 'Role' }
      ],
      title: 'Basic Table'
    });

    // Table with Custom Rendering
    this.customTable = new Table(this.$el.find('.custom-table'), {
      columns: [
        { key: 'name', label: 'Name' },
        { key: 'email', label: 'Email' },
        {
          key: 'status',
          label: 'Status',
          render: (row, value) => this.renderStatusBadge(value)
        },
        {
          key: 'joined',
          label: 'Joined',
          render: (row, value) => this.formatDate(value)
        }
      ],
      title: 'Table with Custom Cell Rendering'
    });

    // Table with Row Actions
    this.actionTable = new Table(this.$el.find('.action-table'), {
      columns: [
        { key: 'name', label: 'Name' },
        { key: 'email', label: 'Email' },
        { key: 'role', label: 'Role' },
        {
          key: 'status',
          label: 'Status',
          render: (row, value) => this.renderStatusBadge(value)
        },
        {
          key: 'actions',
          label: 'Actions',
          render: (row) => this.renderActionButtons(row)
        }
      ],
      title: 'Table with Row Actions'
    });

    // Add action listeners
    this.actionTable.addActionListener('edit', (rowData, index) => {
      this.handleEdit(rowData, index);
    });

    this.actionTable.addActionListener('delete', (rowData, index) => {
      this.handleDelete(rowData, index);
    });

    // Sortable Table
    this.sortableTable = new Table(this.$el.find('.sortable-table'), {
      columns: [
        {
          key: 'name',
          label: 'Name',
          render: (row, value) => this.renderSortableHeader('name', value)
        },
        { key: 'email', label: 'Email' },
        {
          key: 'role',
          label: 'Role',
          render: (row, value) => this.renderSortableHeader('role', value)
        },
        {
          key: 'status',
          label: 'Status',
          render: (row, value) => this.renderStatusBadge(value)
        }
      ],
      title: 'Sortable Table'
    });

    // Add click listener for sortable headers
    this.$el.on('click', '[data-action="sort"]', (e) => {
      const field = $(e.currentTarget).data('field');
      this.handleSort(field);
    });

    // Paginated Table
    this.paginatedTable = new Table(this.$el.find('.paginated-table'), {
      columns: [
        { key: 'id', label: 'ID' },
        { key: 'name', label: 'Name' },
        { key: 'email', label: 'Email' },
        {
          key: 'status',
          label: 'Status',
          render: (row, value) => this.renderStatusBadge(value)
        }
      ],
      title: 'Paginated Table'
    });

    // Empty State Table
    this.emptyTable = new Table(this.$el.find('.empty-table'), {
      columns: [
        { key: 'name', label: 'Name' },
        { key: 'email', label: 'Email' },
        { key: 'role', label: 'Role' },
        { key: 'status', label: 'Status' }
      ],
      title: 'Empty Table'
    });

    // Row Click Table
    this.clickableTable = new Table(this.$el.find('.clickable-table'), {
      columns: [
        { key: 'name', label: 'Name' },
        { key: 'email', label: 'Email' },
        { key: 'role', label: 'Role' },
        {
          key: 'status',
          label: 'Status',
          render: (row, value) => this.renderStatusBadge(value)
        }
      ],
      title: 'Clickable Rows (click any row)'
    });

    this.clickableTable.addRowClickListener((rowData, index, event) => {
      // Don't trigger if clicking on action buttons
      if ($(event.target).closest('[data-action]').length) {
        return;
      }
      this.handleRowClick(rowData, index);
    });
  }

  build() {
    return `
      <div class="space-y-8 p-6">
        <!-- Header -->
        <div class="mb-8">
          <h1 class="text-3xl font-bold text-gray-900 mb-2">Tables Showcase</h1>
          <p class="text-gray-600">
            Comprehensive examples of table configurations and features using the Cringeact Table component.
          </p>
        </div>

        <!-- Basic Table -->
        <div class="showcase-section">
          <div class="basic-table"></div>
          <div class="mt-4 p-4 bg-gray-50 rounded-lg">
            <p class="text-sm text-gray-600">
              <strong>Features:</strong> Simple data display with standard columns
            </p>
          </div>
        </div>

        <!-- Custom Rendering Table -->
        <div class="showcase-section">
          <div class="custom-table"></div>
          <div class="mt-4 p-4 bg-gray-50 rounded-lg">
            <p class="text-sm text-gray-600">
              <strong>Features:</strong> Custom cell rendering for status badges and formatted dates
            </p>
          </div>
        </div>

        <!-- Action Table -->
        <div class="showcase-section">
          <div class="action-table"></div>
          <div class="mt-4 p-4 bg-gray-50 rounded-lg">
            <p class="text-sm text-gray-600">
              <strong>Features:</strong> Row actions with edit/delete buttons using data-action attributes
            </p>
            <div id="action-feedback" class="mt-2 hidden p-2 rounded bg-blue-50 text-blue-700 text-sm"></div>
          </div>
        </div>

        <!-- Sortable Table -->
        <div class="showcase-section">
          <div class="sortable-table"></div>
          <div class="mt-4 p-4 bg-gray-50 rounded-lg flex items-center justify-between">
            <p class="text-sm text-gray-600">
              <strong>Features:</strong> Click column headers to sort (Name or Role)
            </p>
            <div class="text-sm text-gray-500">
              Current sort: <span id="sort-info" class="font-semibold">name (asc)</span>
            </div>
          </div>
        </div>

        <!-- Paginated Table -->
        <div class="showcase-section">
          <div class="paginated-table"></div>
          <div class="mt-4 flex items-center justify-between">
            <div class="flex items-center space-x-2">
              <button
                data-action="prev-page"
                class="px-3 py-2 border border-gray-300 rounded-md text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 flex items-center gap-1"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
                </svg>
                Previous
              </button>
              <span class="text-sm text-gray-700" id="pagination-info">
                Page 1 of 2
              </span>
              <button
                data-action="next-page"
                class="px-3 py-2 border border-gray-300 rounded-md text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 flex items-center gap-1"
              >
                Next
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                </svg>
              </button>
            </div>
            <span class="text-sm text-gray-700" id="items-info">
              Showing 3 of 5 items
            </span>
          </div>
          <div class="mt-2 p-4 bg-gray-50 rounded-lg">
            <p class="text-sm text-gray-600">
              <strong>Features:</strong> Client-side pagination with navigation controls
            </p>
          </div>
        </div>

        <!-- Empty State Table -->
        <div class="showcase-section">
          <div class="empty-table"></div>
          <div class="mt-4 p-4 bg-gray-50 rounded-lg">
            <p class="text-sm text-gray-600">
              <strong>Features:</strong> Displays "No data available" message when empty
            </p>
          </div>
        </div>

        <!-- Clickable Rows Table -->
        <div class="showcase-section">
          <div class="clickable-table"></div>
          <div class="mt-4 p-4 bg-gray-50 rounded-lg">
            <p class="text-sm text-gray-600">
              <strong>Features:</strong> Rows with click handlers (hover to see highlight)
            </p>
            <div id="click-feedback" class="mt-2 hidden p-2 rounded bg-green-50 text-green-700 text-sm"></div>
          </div>
        </div>

        <!-- Interactive Example: Dynamic Data Updates -->
        <div class="showcase-section">
          <div class="bg-white shadow rounded-lg p-6">
            <h3 class="text-lg font-medium text-gray-900 mb-4">Dynamic Data Updates</h3>

            <!-- Controls -->
            <div class="mb-4 flex flex-wrap gap-2">
              <button
                data-action="add-row"
                class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center gap-2"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
                </svg>
                Add Row
              </button>
              <button
                data-action="clear-all"
                class="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 flex items-center gap-2"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                </svg>
                Clear All
              </button>
              <button
                data-action="reset-data"
                class="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 flex items-center gap-2"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                </svg>
                Reset
              </button>
              <input
                type="text"
                id="search-input"
                placeholder="Search by name..."
                class="px-4 py-2 border border-gray-300 rounded-md flex-1 min-w-[200px]"
              />
            </div>

            <!-- Dynamic Table -->
            <div class="dynamic-table"></div>
          </div>
        </div>

        <!-- Responsive Table Example -->
        <div class="showcase-section">
          <div class="bg-white shadow rounded-lg p-6">
            <h3 class="text-lg font-medium text-gray-900 mb-4">Responsive Table</h3>
            <p class="text-sm text-gray-600 mb-4">
              Resize your browser to see horizontal scrolling on smaller screens
            </p>
            <div class="overflow-x-auto">
              <div class="responsive-table"></div>
            </div>
          </div>
        </div>

        <!-- Code Examples -->
        <div class="showcase-section">
          <div class="bg-white shadow rounded-lg p-6">
            <h3 class="text-lg font-medium text-gray-900 mb-4">Code Examples</h3>

            <div class="space-y-4">
              <div>
                <h4 class="font-semibold text-gray-800 mb-2">Basic Table Setup:</h4>
                <pre class="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm"><code>const table = new Table($('.my-table'), {
  columns: [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' }
  ],
  title: 'Users Table'
});

// Set data
table.setState({ data: users });</code></pre>
              </div>

              <div>
                <h4 class="font-semibold text-gray-800 mb-2">Custom Cell Rendering:</h4>
                <pre class="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm"><code>const table = new Table($('.my-table'), {
  columns: [
    {
      key: 'status',
      label: 'Status',
      render: (row, value) => {
        const colors = {
          active: 'bg-green-100 text-green-800',
          inactive: 'bg-red-100 text-red-800'
        };
        return \`&lt;span class="px-2 py-1 rounded-full text-xs \${colors[value]}"&gt;\${value}&lt;/span&gt;\`;
      }
    }
  ]
});</code></pre>
              </div>

              <div>
                <h4 class="font-semibold text-gray-800 mb-2">Row Actions:</h4>
                <pre class="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm"><code>const table = new Table($('.my-table'), {
  columns: [
    {
      key: 'actions',
      label: 'Actions',
      render: (row) => \`
        &lt;button data-action="edit" class="text-blue-600"&gt;Edit&lt;/button&gt;
        &lt;button data-action="delete" class="text-red-600"&gt;Delete&lt;/button&gt;
      \`
    }
  ]
});

// Handle actions
table.addActionListener('edit', (rowData, index) => {
  console.log('Editing:', rowData);
});

table.addActionListener('delete', (rowData, index) => {
  console.log('Deleting:', rowData);
});</code></pre>
              </div>

              <div>
                <h4 class="font-semibold text-gray-800 mb-2">Row Click Handler:</h4>
                <pre class="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm"><code>table.addRowClickListener((rowData, index, event) => {
  console.log('Row clicked:', rowData);
  // Navigate, show details, etc.
});</code></pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  render() {
    // Update basic table
    this.basicTable.setState({ data: this.state.basicTableData });

    // Update custom table
    this.customTable.setState({ data: this.state.basicTableData });

    // Update action table
    this.actionTable.setState({ data: this.state.actionTableData });

    // Update sortable table
    const sortedData = this.getSortedData(this.state.sortableTableData);
    this.sortableTable.setState({ data: sortedData });
    this.$el.find('#sort-info').text(`${this.state.sortField} (${this.state.sortDirection})`);

    // Update paginated table
    const paginatedData = this.getPaginatedData();
    this.paginatedTable.setState({ data: paginatedData });

    const totalPages = Math.ceil(this.state.basicTableData.length / this.state.itemsPerPage);
    const startItem = (this.state.currentPage - 1) * this.state.itemsPerPage + 1;
    const endItem = Math.min(this.state.currentPage * this.state.itemsPerPage, this.state.basicTableData.length);

    this.$el.find('#pagination-info').text(`Page ${this.state.currentPage} of ${totalPages}`);
    this.$el.find('#items-info').text(`Showing ${endItem - startItem + 1} of ${this.state.basicTableData.length} items`);

    // Update pagination buttons
    this.$el.find('[data-action="prev-page"]').prop('disabled', this.state.currentPage === 1);
    this.$el.find('[data-action="next-page"]').prop('disabled', this.state.currentPage === totalPages);

    // Update empty table (always empty)
    this.emptyTable.setState({ data: [] });

    // Update clickable table
    this.clickableTable.setState({ data: this.state.basicTableData });

    // Update dynamic table
    const filteredData = this.getFilteredData();
    this.dynamicTable.setState({ data: filteredData });

    // Update responsive table
    this.responsiveTable.setState({ data: this.state.basicTableData });
  }

  onMount() {
    // Initialize dynamic table
    this.dynamicTable = new Table(this.$el.find('.dynamic-table'), {
      columns: [
        { key: 'id', label: 'ID' },
        { key: 'name', label: 'Name' },
        { key: 'email', label: 'Email' },
        {
          key: 'status',
          label: 'Status',
          render: (row, value) => this.renderStatusBadge(value)
        },
        {
          key: 'actions',
          label: 'Actions',
          render: (row) => `
            <button data-action="remove" class="text-red-600 hover:text-red-800 text-sm">
              Remove
            </button>
          `
        }
      ]
    });

    this.dynamicTable.addActionListener('remove', (rowData, index) => {
      this.handleRemoveRow(rowData);
    });

    // Initialize responsive table
    this.responsiveTable = new Table(this.$el.find('.responsive-table'), {
      columns: [
        { key: 'id', label: 'ID' },
        { key: 'name', label: 'Name' },
        { key: 'email', label: 'Email' },
        { key: 'role', label: 'Role' },
        {
          key: 'status',
          label: 'Status',
          render: (row, value) => this.renderStatusBadge(value)
        },
        { key: 'joined', label: 'Joined Date' }
      ],
      title: 'All User Details'
    });

    // Bind event handlers
    this.$el.on('click', '[data-action="add-row"]', () => this.handleAddRow());
    this.$el.on('click', '[data-action="clear-all"]', () => this.handleClearAll());
    this.$el.on('click', '[data-action="reset-data"]', () => this.handleResetData());
    this.$el.on('click', '[data-action="prev-page"]', () => this.handlePrevPage());
    this.$el.on('click', '[data-action="next-page"]', () => this.handleNextPage());
    this.$el.on('input', '#search-input', (e) => this.handleSearch(e.target.value));

    // Initial render
    this.render();
  }

  // Helper: Render status badge
  renderStatusBadge(status) {
    const badges = {
      active: 'bg-green-100 text-green-800',
      inactive: 'bg-red-100 text-red-800',
      pending: 'bg-yellow-100 text-yellow-800'
    };
    const colorClass = badges[status] || 'bg-gray-100 text-gray-800';
    return `<span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full ${colorClass}">${status}</span>`;
  }

  // Helper: Render action buttons
  renderActionButtons(row) {
    return `
      <div class="flex items-center space-x-2">
        <button data-action="edit" class="text-blue-600 hover:text-blue-800" title="Edit">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
          </svg>
        </button>
        <button data-action="delete" class="text-red-600 hover:text-red-800" title="Delete">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
          </svg>
        </button>
      </div>
    `;
  }

  // Helper: Format date
  formatDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  }

  // Helper: Render sortable header
  renderSortableHeader(field, value) {
    // This is actually a cell value, not a header, but we keep it simple
    return value;
  }

  // Helper: Get sorted data
  getSortedData(data) {
    return [...data].sort((a, b) => {
      const aVal = a[this.state.sortField];
      const bVal = b[this.state.sortField];
      if (aVal < bVal) return this.state.sortDirection === 'asc' ? -1 : 1;
      if (aVal > bVal) return this.state.sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }

  // Helper: Get paginated data
  getPaginatedData() {
    const start = (this.state.currentPage - 1) * this.state.itemsPerPage;
    const end = start + this.state.itemsPerPage;
    return this.state.basicTableData.slice(start, end);
  }

  // Helper: Get filtered data
  getFilteredData() {
    if (!this.state.searchQuery) {
      return this.state.basicTableData;
    }
    const query = this.state.searchQuery.toLowerCase();
    return this.state.basicTableData.filter(row =>
      row.name.toLowerCase().includes(query)
    );
  }

  // Event Handlers
  handleEdit(rowData, index) {
    const $feedback = this.$el.find('#action-feedback');
    $feedback.removeClass('hidden').text(`Edit clicked for: ${rowData.name}`);
    setTimeout(() => $feedback.addClass('hidden'), 3000);
  }

  handleDelete(rowData, index) {
    const $feedback = this.$el.find('#action-feedback');
    $feedback.removeClass('hidden').text(`Delete clicked for: ${rowData.name}`);
    setTimeout(() => $feedback.addClass('hidden'), 3000);
  }

  handleSort(field) {
    if (field === this.state.sortField) {
      this.setState({ sortDirection: this.state.sortDirection === 'asc' ? 'desc' : 'asc' });
    } else {
      this.setState({ sortField: field, sortDirection: 'asc' });
    }
  }

  handleRowClick(rowData, index) {
    const $feedback = this.$el.find('#click-feedback');
    $feedback.removeClass('hidden').text(`Row clicked: ${rowData.name} (${rowData.email})`);
    setTimeout(() => $feedback.addClass('hidden'), 3000);
  }

  handleAddRow() {
    const newId = Math.max(...this.state.basicTableData.map(u => u.id), 0) + 1;
    const names = ['Michael Scott', 'Dwight Schrute', 'Jim Halpert', 'Pam Beesly', 'Ryan Howard'];
    const roles = ['Admin', 'Editor', 'Viewer'];
    const statuses = ['active', 'inactive', 'pending'];

    const randomName = names[Math.floor(Math.random() * names.length)];
    const randomRole = roles[Math.floor(Math.random() * roles.length)];
    const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];

    const newUser = {
      id: newId,
      name: randomName,
      email: `${randomName.toLowerCase().replace(' ', '.')}@example.com`,
      role: randomRole,
      status: randomStatus,
      joined: new Date().toISOString().split('T')[0]
    };

    this.setState({
      basicTableData: [...this.state.basicTableData, newUser],
      sortableTableData: [...this.state.sortableTableData, newUser],
      actionTableData: [...this.state.actionTableData, newUser]
    });
  }

  handleClearAll() {
    this.setState({
      basicTableData: [],
      sortableTableData: [],
      actionTableData: []
    });
  }

  handleResetData() {
    this.setState({
      basicTableData: [...this.sampleUsers],
      sortableTableData: [...this.sampleUsers],
      actionTableData: [...this.sampleUsers],
      searchQuery: ''
    });
    this.$el.find('#search-input').val('');
  }

  handleRemoveRow(rowData) {
    this.setState({
      basicTableData: this.state.basicTableData.filter(u => u.id !== rowData.id),
      sortableTableData: this.state.sortableTableData.filter(u => u.id !== rowData.id),
      actionTableData: this.state.actionTableData.filter(u => u.id !== rowData.id)
    });
  }

  handlePrevPage() {
    if (this.state.currentPage > 1) {
      this.setState({ currentPage: this.state.currentPage - 1 });
    }
  }

  handleNextPage() {
    const totalPages = Math.ceil(this.state.basicTableData.length / this.state.itemsPerPage);
    if (this.state.currentPage < totalPages) {
      this.setState({ currentPage: this.state.currentPage + 1 });
    }
  }

  handleSearch(query) {
    this.setState({ searchQuery: query });
  }
}

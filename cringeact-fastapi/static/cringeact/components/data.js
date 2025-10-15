import { Component } from '../core.js';

/**
 * @typedef {Object} StatCardProps
 * @property {string} title - Stat title
 * @property {string|number} value - Stat value to display
 * @property {string} icon - HTML string for icon (e.g., SVG or emoji)
 * @property {string} iconColor - Tailwind background color class (e.g., 'bg-blue-500')
 * @property {string} [description=''] - Optional description text
 */

/**
 * StatCard component - Displays a statistic with icon, title, and value
 */
export class StatCard extends Component {
  /**
   * @param {jQuery} $el
   * @param {StatCardProps} props
   */
  constructor($el, props, children = []) {
    super($el, props, children);
    this.$value = this.$el.find('.stat-card__value');
    this.$title = this.$el.find('.stat-card__title');
    this.$description = this.$el.find('.stat-card__description');
  }

  build() {
    const { title = '', value = '', icon = '', iconColor = 'bg-gray-500', description = '' } = this.props;

    return `
      <div class="bg-white overflow-hidden shadow rounded-lg">
        <div class="p-5">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="${iconColor} w-8 h-8 rounded-md flex items-center justify-center">
                ${icon}
              </div>
            </div>
            <div class="ml-5 w-0 flex-1">
              <dl>
                <dt class="stat-card__title text-sm font-medium text-gray-500 truncate">${title}</dt>
                <dd class="stat-card__value text-lg font-medium text-gray-900">${value}</dd>
                ${description ? `<dd class="stat-card__description text-xs text-gray-400 mt-1">${description}</dd>` : '<dd class="stat-card__description text-xs text-gray-400 mt-1" style="display: none;"></dd>'}
              </dl>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  render() {
    // Update dynamic content
    if (this.state.value !== undefined) {
      this.$value.text(this.state.value);
    }
    if (this.state.title !== undefined) {
      this.$title.text(this.state.title);
    }
    if (this.state.description !== undefined) {
      if (this.state.description) {
        this.$description.text(this.state.description).show();
      } else {
        this.$description.hide();
      }
    }
  }
}


/**
 * @typedef {Object} TableColumn
 * @property {string} key - Data key for this column
 * @property {string} label - Column header label
 * @property {Function} [render] - Optional custom render function (row, value) => HTML string
 */

/**
 * @typedef {Object} TableProps
 * @property {TableColumn[]} columns - Column definitions
 * @property {string} [title=''] - Table title
 * @property {string} [className=''] - Additional CSS classes
 */

/**
 * Table component - Generic data table with configurable columns
 */
export class Table extends Component {
  /**
   * @param {jQuery} $el
   * @param {TableProps} props
   */
  constructor($el, props, children = []) {
    super($el, props, children);
    this.$title = this.$el.find('.table__title');
    this.$tbody = this.$el.find('.table__tbody');
    this.state = { data: [] };
  }

  build() {
    const { columns = [], title = '', className = '' } = this.props;

    const headersHtml = columns.map(col => `
      <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
        ${col.label}
      </th>
    `).join('');

    return `
      <div class="bg-white shadow rounded-lg ${className}">
        <div class="px-4 py-5 sm:p-6">
          ${title ? `<h3 class="table__title text-lg font-medium text-gray-900 mb-4">${title}</h3>` : ''}
          <div class="overflow-hidden">
            <table class="min-w-full divide-y divide-gray-200">
              <thead class="bg-gray-50">
                <tr>
                  ${headersHtml}
                </tr>
              </thead>
              <tbody class="table__tbody bg-white divide-y divide-gray-200">
                <!-- Rows will be rendered here -->
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  render() {
    const { columns = [] } = this.props;
    const data = this.state.data || [];

    // Render table rows
    const rowsHtml = data.map((row, index) => {
      const cellsHtml = columns.map(col => {
        const value = row[col.key];
        const content = col.render ? col.render(row, value) : this._escapeHtml(value);
        return `<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${content}</td>`;
      }).join('');

      return `<tr class="hover:bg-gray-50" data-row-index="${index}">${cellsHtml}</tr>`;
    }).join('');

    this.$tbody.html(rowsHtml || '<tr><td colspan="' + columns.length + '" class="px-6 py-4 text-center text-sm text-gray-500">No data available</td></tr>');
  }

  onMount() {
    // Event delegation for row clicks
    this.$el.on('click', 'tbody tr', (e) => {
      const $row = $(e.currentTarget);
      const index = $row.data('row-index');
      const rowData = this.state.data[index];

      if (this.row_click_listeners) {
        this.row_click_listeners.forEach(fn => fn(rowData, index, e));
      }
    });

    // Event delegation for custom row actions (e.g., buttons with data-action attribute)
    this.$el.on('click', '[data-action]', (e) => {
      e.stopPropagation(); // Prevent row click from firing
      const action = $(e.currentTarget).data('action');
      const $row = $(e.currentTarget).closest('tr');
      const index = $row.data('row-index');
      const rowData = this.state.data[index];

      if (this.action_listeners && this.action_listeners[action]) {
        this.action_listeners[action].forEach(fn => fn(rowData, index, e));
      }
    });
  }

  /**
   * Register a row click handler
   * @param {Function} fn - Handler function (rowData, index, event)
   */
  addRowClickListener(fn) {
    if (!this.row_click_listeners) {
      this.row_click_listeners = [];
    }
    this.row_click_listeners.push(fn);
  }

  /**
   * Register an action handler for buttons/links with data-action attribute
   * @param {string} action - Action name (matches data-action attribute)
   * @param {Function} fn - Handler function (rowData, index, event)
   */
  addActionListener(action, fn) {
    if (!this.action_listeners) {
      this.action_listeners = {};
    }
    if (!this.action_listeners[action]) {
      this.action_listeners[action] = [];
    }
    this.action_listeners[action].push(fn);
  }

  /**
   * Escape HTML to prevent XSS
   * @private
   */
  _escapeHtml(text) {
    if (text === null || text === undefined) {
      return '';
    }
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    };
    return String(text).replace(/[&<>"']/g, m => map[m]);
  }
}

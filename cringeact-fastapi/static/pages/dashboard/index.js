import { Component } from '/cringeact/core.js';
import { StatCard, Table } from '/cringeact/index.js';
import { LineChart, PieChart, BarChart } from '/cringeact/index.js';

// ============================================
// API CLIENT (Type-safe via JSDoc)
// ============================================

/**
 * @typedef {Object} DashboardStats
 * @property {number} total_users
 * @property {number} total_revenue
 * @property {number} total_orders
 * @property {number} growth_rate
 */

/**
 * @typedef {Object} Transaction
 * @property {string} id
 * @property {string} user
 * @property {string} amount
 * @property {string} status
 */

/**
 * API client for dashboard page
 */
class DashboardApiClient {
  /**
   * Get dashboard statistics
   * @returns {Promise<DashboardStats>}
   */
  async getStats() {
    const res = await fetch('/api/dashboard/stats');
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
    return res.json();
  }

  /**
   * Get recent transactions
   * @returns {Promise<Transaction[]>}
   */
  async getTransactions() {
    const res = await fetch('/api/dashboard/transactions');
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
    return res.json();
  }

  /**
   * Get monthly finance data
   * @returns {Promise<Array>}
   */
  async getMonthlyData() {
    const res = await fetch('/api/dashboard/monthly-data');
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
    return res.json();
  }

  /**
   * Get device distribution
   * @returns {Promise<Array>}
   */
  async getDeviceData() {
    const res = await fetch('/api/dashboard/device-distribution');
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
    return res.json();
  }

  /**
   * Get hourly activity
   * @returns {Promise<Array>}
   */
  async getHourlyActivity() {
    const res = await fetch('/api/dashboard/hourly-activity');
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
    return res.json();
  }
}

// ============================================
// DASHBOARD COMPONENT
// ============================================

class Dashboard extends Component {
  constructor($el, props, children = []) {
    super($el, props, children);

    // Create child components (after build() runs in super)
    this.statUsers = new StatCard(this.$el.find('.stat-users'), {
      title: 'Total Users',
      icon: '<span class="text-white text-sm font-bold">👥</span>',
      iconColor: 'bg-indigo-500'
    });

    this.statRevenue = new StatCard(this.$el.find('.stat-revenue'), {
      title: 'Revenue',
      icon: '<span class="text-white text-sm font-bold">💰</span>',
      iconColor: 'bg-green-500'
    });

    this.statOrders = new StatCard(this.$el.find('.stat-orders'), {
      title: 'Total Orders',
      icon: '<span class="text-white text-sm font-bold">📦</span>',
      iconColor: 'bg-yellow-500'
    });

    this.statGrowth = new StatCard(this.$el.find('.stat-growth'), {
      title: 'Growth Rate',
      icon: '<span class="text-white text-sm font-bold">📈</span>',
      iconColor: 'bg-red-500'
    });

    this.transactionsTable = new Table(this.$el.find('.transactions-table'), {
      columns: [
        { key: 'id', label: 'ID' },
        { key: 'user', label: 'User' },
        { key: 'amount', label: 'Amount' },
        { key: 'status', label: 'Status' }
      ],
      title: 'Recent Transactions'
    });

    this.monthlyChart = new BarChart(this.$el.find('.monthly-chart'), {
      title: 'Monthly Finance'
    });

    this.deviceChart = new PieChart(this.$el.find('.device-chart'), {
      title: 'Device Distribution'
    });

    this.hourlyChart = new LineChart(this.$el.find('.hourly-chart'), {
      title: 'Hourly Activity'
    });

    this.$loadingMessage = this.$el.find('.loading-message');
    this.$errorMessage = this.$el.find('.error-message');
    this.$dashboardContent = this.$el.find('.dashboard-content');
  }

  build() {
    return `
      <div class="min-h-screen">
        <!-- Navigation -->
        <nav class="bg-white shadow-sm">
          <div class="max-w-7xl mx-auto px-4 py-4">
            <div class="flex items-center justify-between">
              <h1 class="text-xl font-bold text-gray-900">Cringeact Dashboard</h1>
              <div class="flex gap-4">
                <a href="/" class="text-gray-600 hover:text-gray-900">Home</a>
                <a href="/pages/dashboard/" class="text-blue-600 font-semibold">Dashboard</a>
                <a href="/pages/docs/" class="text-gray-600 hover:text-gray-900">Docs</a>
                <a href="/pages/showcase/" class="text-gray-600 hover:text-gray-900">Showcase</a>
              </div>
            </div>
          </div>
        </nav>

        <!-- Loading State -->
        <div class="loading-message flex items-center justify-center min-h-screen">
          <div class="text-center">
            <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
            <div class="text-lg text-gray-600">Loading dashboard...</div>
          </div>
        </div>

        <!-- Error State -->
        <div class="error-message hidden flex items-center justify-center min-h-screen">
          <div class="text-center">
            <div class="text-red-600 mb-4 text-lg font-semibold">Error Loading Dashboard</div>
            <div class="text-gray-600 mb-4">Failed to load dashboard data</div>
            <button
              data-action="retry"
              class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Retry
            </button>
          </div>
        </div>

        <!-- Dashboard Content -->
        <div class="dashboard-content hidden">
          <div class="max-w-7xl mx-auto px-4 py-8">
            <!-- Stats Grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div class="stat-users"></div>
              <div class="stat-revenue"></div>
              <div class="stat-orders"></div>
              <div class="stat-growth"></div>
            </div>

            <!-- Charts Grid -->
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <div class="monthly-chart"></div>
              <div class="device-chart"></div>
            </div>

            <!-- Full-width Line Chart -->
            <div class="mb-8">
              <div class="hourly-chart"></div>
            </div>

            <!-- Transactions Table -->
            <div class="transactions-table"></div>
          </div>
        </div>
      </div>
    `;
  }

  render() {
    // Show/hide loading/error/content based on state
    if (this.state.loading) {
      this.$loadingMessage.removeClass('hidden');
      this.$errorMessage.addClass('hidden');
      this.$dashboardContent.addClass('hidden');
      return;
    }

    if (this.state.error) {
      this.$loadingMessage.addClass('hidden');
      this.$errorMessage.removeClass('hidden');
      this.$dashboardContent.addClass('hidden');
      return;
    }

    // Show content and update children
    this.$loadingMessage.addClass('hidden');
    this.$errorMessage.addClass('hidden');
    this.$dashboardContent.removeClass('hidden');

    // Update stats
    if (this.state.stats) {
      this.statUsers.setState({ value: this.state.stats.total_users.toLocaleString() });
      this.statRevenue.setState({ value: `$${this.state.stats.total_revenue.toLocaleString()}` });
      this.statOrders.setState({ value: this.state.stats.total_orders.toLocaleString() });
      this.statGrowth.setState({ value: `${this.state.stats.growth_rate}%` });
    }

    // Update transactions table
    if (this.state.transactions) {
      this.transactionsTable.setState({ data: this.state.transactions });
    }

    // Update charts
    if (this.state.monthlyData) {
      this.monthlyChart.setState({ data: this.state.monthlyData });
    }

    if (this.state.deviceData) {
      this.deviceChart.setState({ data: this.state.deviceData });
    }

    if (this.state.hourlyData) {
      this.hourlyChart.setState({ data: this.state.hourlyData });
    }
  }

  onMount() {
    // Bind retry button
    this.$el.on('click', '[data-action="retry"]', () => {
      this.loadData();
    });
  }

  async loadData() {
    const api = new DashboardApiClient();

    try {
      this.setState({ loading: true, error: null });

      // Fetch all data in parallel
      const [stats, transactions, monthlyData, deviceData, hourlyData] = await Promise.all([
        api.getStats(),
        api.getTransactions(),
        api.getMonthlyData(),
        api.getDeviceData(),
        api.getHourlyActivity()
      ]);

      this.setState({
        loading: false,
        stats,
        transactions,
        monthlyData,
        deviceData,
        hourlyData
      });
    } catch (error) {
      console.error('Failed to load dashboard:', error);
      this.setState({
        loading: false,
        error: error.message
      });
    }
  }
}

// ============================================
// PAGE INITIALIZATION
// ============================================

$(document).ready(async () => {
  const $app = $('#app');
  const dashboard = new Dashboard($app, {}, []);

  // Load initial data
  await dashboard.loadData();
});

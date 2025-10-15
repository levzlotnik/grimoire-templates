import { Component } from '../core.js';

/**
 * @typedef {Object} LineChartDataPoint
 * @property {string} time - Time label (e.g., "12:00", "13:00")
 * @property {number} value - Data value
 */

/**
 * @typedef {Object} LineChartProps
 * @property {string} [title='Line Chart'] - Chart title
 * @property {string} [lineColor='#8884d8'] - Line color
 * @property {number} [strokeWidth=2] - Line stroke width
 */

/**
 * Line Chart component using Chart.js
 *
 * Displays time-series data as a line chart with grid and tooltips.
 *
 * @example
 * const $container = $('#line-chart');
 * const lineChart = new LineChart($container, { title: 'Hourly Activity' });
 * lineChart.setState({
 *   data: [
 *     { time: '00:00', value: 10 },
 *     { time: '01:00', value: 15 }
 *   ]
 * });
 */
export class LineChart extends Component {
  /**
   * @param {jQuery} $el
   * @param {LineChartProps} props
   */
  constructor($el, props, children = []) {
    super($el, props, children);
    this.$canvas = this.$el.find('.chart-canvas');
    this.chart = null;
  }

  build() {
    const { title = 'Line Chart' } = this.props;

    return `
      <div class="bg-white p-6 rounded-lg shadow">
        <h3 class="text-lg font-medium text-gray-900 mb-4">${title}</h3>
        <div class="chart-container" style="position: relative; height: 300px;">
          <canvas class="chart-canvas"></canvas>
        </div>
      </div>
    `;
  }

  onMount() {
    const { lineColor = '#8884d8', strokeWidth = 2 } = this.props;
    const canvas = this.$canvas[0];
    const ctx = canvas.getContext('2d');

    this.chart = new window.Chart(ctx, {
      type: 'line',
      data: {
        labels: [],
        datasets: [{
          label: 'Value',
          data: [],
          borderColor: lineColor,
          backgroundColor: lineColor + '20', // Add transparency
          borderWidth: strokeWidth,
          tension: 0.4, // Smooth curve (similar to monotone)
          pointRadius: 4,
          pointHoverRadius: 6,
          fill: false
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            mode: 'index',
            intersect: false
          }
        },
        scales: {
          x: {
            grid: {
              display: true,
              drawBorder: true
            }
          },
          y: {
            grid: {
              display: true,
              drawBorder: true
            },
            beginAtZero: true
          }
        },
        interaction: {
          mode: 'nearest',
          axis: 'x',
          intersect: false
        }
      }
    });
  }

  render() {
    if (!this.chart || !this.state.data) return;

    const data = this.state.data || [];
    this.chart.data.labels = data.map(item => item.time);
    this.chart.data.datasets[0].data = data.map(item => item.value);
    this.chart.update();
  }
}


/**
 * @typedef {Object} PieChartDataPoint
 * @property {string} name - Segment name (e.g., "Desktop", "Mobile")
 * @property {number} value - Segment value
 * @property {string} color - Segment color (hex format)
 */

/**
 * @typedef {Object} PieChartProps
 * @property {string} [title='Pie Chart'] - Chart title
 */

/**
 * Pie Chart component using Chart.js
 *
 * Displays data distribution as a pie chart with percentages.
 *
 * @example
 * const $container = $('#pie-chart');
 * const pieChart = new PieChart($container, { title: 'Device Distribution' });
 * pieChart.setState({
 *   data: [
 *     { name: 'Desktop', value: 60, color: '#8884d8' },
 *     { name: 'Mobile', value: 40, color: '#82ca9d' }
 *   ]
 * });
 */
export class PieChart extends Component {
  /**
   * @param {jQuery} $el
   * @param {PieChartProps} props
   */
  constructor($el, props, children = []) {
    super($el, props, children);
    this.$canvas = this.$el.find('.chart-canvas');
    this.chart = null;
  }

  build() {
    const { title = 'Pie Chart' } = this.props;

    return `
      <div class="bg-white p-6 rounded-lg shadow">
        <h3 class="text-lg font-medium text-gray-900 mb-4">${title}</h3>
        <div class="chart-container" style="position: relative; height: 300px;">
          <canvas class="chart-canvas"></canvas>
        </div>
      </div>
    `;
  }

  onMount() {
    const canvas = this.$canvas[0];
    const ctx = canvas.getContext('2d');

    this.chart = new window.Chart(ctx, {
      type: 'pie',
      data: {
        labels: [],
        datasets: [{
          data: [],
          backgroundColor: [],
          borderWidth: 2,
          borderColor: '#ffffff'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              padding: 15,
              font: {
                size: 12
              }
            }
          },
          tooltip: {
            callbacks: {
              label: function(context) {
                const label = context.label || '';
                const value = context.parsed || 0;
                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                const percentage = ((value / total) * 100).toFixed(0);
                return `${label}: ${percentage}%`;
              }
            }
          }
        }
      }
    });
  }

  render() {
    if (!this.chart || !this.state.data) return;

    const data = this.state.data || [];
    this.chart.data.labels = data.map(item => item.name);
    this.chart.data.datasets[0].data = data.map(item => item.value);
    this.chart.data.datasets[0].backgroundColor = data.map(item => item.color);
    this.chart.update();
  }
}


/**
 * @typedef {Object} BarChartDataPoint
 * @property {string} name - Category name (e.g., "Jan", "Feb")
 * @property {number} revenue - Revenue value
 * @property {number} expenses - Expenses value
 */

/**
 * @typedef {Object} BarChartProps
 * @property {string} [title='Bar Chart'] - Chart title
 * @property {string} [revenueColor='#10B981'] - Revenue bar color
 * @property {string} [expensesColor='#EF4444'] - Expenses bar color
 */

/**
 * Bar Chart component using Chart.js
 *
 * Displays financial data (revenue vs expenses) as grouped bar chart.
 *
 * @example
 * const $container = $('#bar-chart');
 * const barChart = new BarChart($container, { title: 'Monthly Finance' });
 * barChart.setState({
 *   data: [
 *     { name: 'Jan', revenue: 50000, expenses: 30000 },
 *     { name: 'Feb', revenue: 60000, expenses: 35000 }
 *   ]
 * });
 */
export class BarChart extends Component {
  /**
   * @param {jQuery} $el
   * @param {BarChartProps} props
   */
  constructor($el, props, children = []) {
    super($el, props, children);
    this.$canvas = this.$el.find('.chart-canvas');
    this.chart = null;
  }

  build() {
    const { title = 'Bar Chart' } = this.props;

    return `
      <div class="bg-white p-6 rounded-lg shadow">
        <h3 class="text-lg font-medium text-gray-900 mb-4">${title}</h3>
        <div class="chart-container" style="position: relative; height: 300px;">
          <canvas class="chart-canvas"></canvas>
        </div>
      </div>
    `;
  }

  onMount() {
    const { revenueColor = '#10B981', expensesColor = '#EF4444' } = this.props;
    const canvas = this.$canvas[0];
    const ctx = canvas.getContext('2d');

    this.chart = new window.Chart(ctx, {
      type: 'bar',
      data: {
        labels: [],
        datasets: [
          {
            label: 'Revenue',
            data: [],
            backgroundColor: revenueColor,
            borderWidth: 0,
            borderRadius: 4
          },
          {
            label: 'Expenses',
            data: [],
            backgroundColor: expensesColor,
            borderWidth: 0,
            borderRadius: 4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              padding: 15,
              usePointStyle: true,
              font: {
                size: 12
              }
            }
          },
          tooltip: {
            callbacks: {
              label: function(context) {
                const label = context.dataset.label || '';
                const value = context.parsed.y || 0;
                return `${label}: $${value.toLocaleString()}`;
              }
            }
          }
        },
        scales: {
          x: {
            grid: {
              display: false
            }
          },
          y: {
            grid: {
              display: true,
              drawBorder: false
            },
            beginAtZero: true,
            ticks: {
              callback: function(value) {
                return '$' + value.toLocaleString();
              }
            }
          }
        }
      }
    });
  }

  render() {
    if (!this.chart || !this.state.data) return;

    const data = this.state.data || [];
    this.chart.data.labels = data.map(item => item.name);
    this.chart.data.datasets[0].data = data.map(item => item.revenue);
    this.chart.data.datasets[1].data = data.map(item => item.expenses);
    this.chart.update();
  }
}

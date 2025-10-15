import { Component } from '../core.js';

/**
 * @typedef {Object} CardProps
 * @property {string} [title=''] - Card header title
 * @property {string} [className=''] - Additional CSS classes
 */

/**
 * Card component - Container with optional header, body, footer
 *
 * USAGE:
 * - Use slots to populate header, body, footer sections
 * - Pass title prop for automatic header generation
 * - Access sections via this.$header, this.$body, this.$footer
 *
 * @example
 * const $card = $('<div></div>');
 * const card = new Card($card, { title: 'User Profile' });
 * card.$body.html('<p>Content goes here</p>');
 * card.$footer.html('<button>Save</button>');
 */
export class Card extends Component {
  /**
   * @param {jQuery} $el
   * @param {CardProps} props
   */
  constructor($el, props, children = []) {
    super($el, props, children);
    this.$header = this.$el.find('.card__header');
    this.$body = this.$el.find('.card__body');
    this.$footer = this.$el.find('.card__footer');
  }

  build() {
    const { title = '', className = '' } = this.props;

    return `
      <div class="bg-white shadow rounded-lg overflow-hidden ${className}">
        ${title ? `<div class="card__header px-6 py-4 border-b border-gray-200">
          <h3 class="text-lg font-semibold text-gray-900">${title}</h3>
        </div>` : '<div class="card__header px-6 py-4 border-b border-gray-200 hidden"></div>'}
        <div class="card__body p-6"></div>
        <div class="card__footer px-6 py-4 bg-gray-50 border-t border-gray-200 hidden"></div>
      </div>
    `;
  }

  render() {
    // Show/hide header if title is set
    if (this.state.title !== undefined) {
      if (this.state.title) {
        this.$header.removeClass('hidden').find('h3').text(this.state.title);
      } else {
        this.$header.addClass('hidden');
      }
    }

    // Show/hide footer if showFooter state is set
    if (this.state.showFooter !== undefined) {
      if (this.state.showFooter) {
        this.$footer.removeClass('hidden');
      } else {
        this.$footer.addClass('hidden');
      }
    }
  }
}


/**
 * @typedef {Object} ContainerProps
 * @property {string} [maxWidth='7xl'] - Max width class (sm|md|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl)
 * @property {string} [className=''] - Additional CSS classes
 */

/**
 * Container component - Max-width centered container
 *
 * USAGE:
 * - Use for page-level content wrapping
 * - Controls max-width and centers content
 * - Adds responsive horizontal padding
 *
 * @example
 * const $container = $('<div></div>');
 * const container = new Container($container, { maxWidth: '5xl' });
 * container.$content.html('<h1>Page content</h1>');
 */
export class Container extends Component {
  /**
   * @param {jQuery} $el
   * @param {ContainerProps} props
   */
  constructor($el, props, children = []) {
    super($el, props, children);
    this.$content = this.$el.find('.container__content');
  }

  build() {
    const { maxWidth = '7xl', className = '' } = this.props;

    return `
      <div class="mx-auto px-4 sm:px-6 lg:px-8 max-w-${maxWidth} ${className}">
        <div class="container__content"></div>
      </div>
    `;
  }

  render() {
    // Container is mostly static, but can update max-width if needed
    if (this.state.maxWidth !== undefined) {
      const currentClasses = this.$el.find('.mx-auto').attr('class');
      const newClasses = currentClasses.replace(/max-w-\w+/, `max-w-${this.state.maxWidth}`);
      this.$el.find('.mx-auto').attr('class', newClasses);
    }
  }
}


/**
 * @typedef {Object} GridProps
 * @property {number} [cols=1] - Number of columns (1-12)
 * @property {number} [gap=4] - Gap size (0-12)
 * @property {string} [className=''] - Additional CSS classes
 */

/**
 * Grid component - Responsive grid layout
 *
 * USAGE:
 * - Creates a CSS Grid layout
 * - Supports 1-12 columns
 * - Use $content to add grid items
 *
 * @example
 * const $grid = $('<div></div>');
 * const grid = new Grid($grid, { cols: 3, gap: 6 });
 * grid.$content.html(`
 *   <div>Item 1</div>
 *   <div>Item 2</div>
 *   <div>Item 3</div>
 * `);
 *
 * // Update to 2 columns
 * grid.setState({ cols: 2 });
 */
export class Grid extends Component {
  /**
   * @param {jQuery} $el
   * @param {GridProps} props
   */
  constructor($el, props, children = []) {
    super($el, props, children);
    this.$content = this.$el.find('.grid__content');
  }

  build() {
    const { cols = 1, gap = 4, className = '' } = this.props;

    return `
      <div class="grid grid-cols-${cols} gap-${gap} ${className}">
        <div class="grid__content contents"></div>
      </div>
    `;
  }

  render() {
    // Update grid columns if state changes
    if (this.state.cols !== undefined || this.state.gap !== undefined) {
      const cols = this.state.cols !== undefined ? this.state.cols : this.props.cols || 1;
      const gap = this.state.gap !== undefined ? this.state.gap : this.props.gap || 4;

      const currentClasses = this.$el.find('.grid').attr('class');
      let newClasses = currentClasses
        .replace(/grid-cols-\d+/, `grid-cols-${cols}`)
        .replace(/gap-\d+/, `gap-${gap}`);

      this.$el.find('.grid').attr('class', newClasses);
    }
  }
}


/**
 * @typedef {Object} StackProps
 * @property {string} [direction='vertical'] - Stack direction (vertical|horizontal)
 * @property {number} [gap=4] - Gap size (0-12)
 * @property {string} [align='start'] - Align items (start|center|end|stretch)
 * @property {string} [justify='start'] - Justify content (start|center|end|between|around)
 * @property {string} [className=''] - Additional CSS classes
 */

/**
 * Stack component - Vertical/horizontal flex layout
 *
 * USAGE:
 * - Flexbox-based layout for stacking items
 * - Supports vertical (column) and horizontal (row) stacking
 * - Configurable gap, alignment, and justification
 *
 * @example
 * const $stack = $('<div></div>');
 * const stack = new Stack($stack, {
 *   direction: 'horizontal',
 *   gap: 4,
 *   align: 'center',
 *   justify: 'between'
 * });
 * stack.$content.html(`
 *   <button>Cancel</button>
 *   <button>Save</button>
 * `);
 *
 * // Change to vertical
 * stack.setState({ direction: 'vertical' });
 */
export class Stack extends Component {
  /**
   * @param {jQuery} $el
   * @param {StackProps} props
   */
  constructor($el, props, children = []) {
    super($el, props, children);
    this.$content = this.$el.find('.stack__content');
  }

  build() {
    const {
      direction = 'vertical',
      gap = 4,
      align = 'start',
      justify = 'start',
      className = ''
    } = this.props;

    const directionClass = direction === 'vertical' ? 'flex-col' : 'flex-row';

    const alignClasses = {
      start: 'items-start',
      center: 'items-center',
      end: 'items-end',
      stretch: 'items-stretch'
    };

    const justifyClasses = {
      start: 'justify-start',
      center: 'justify-center',
      end: 'justify-end',
      between: 'justify-between',
      around: 'justify-around'
    };

    const alignClass = alignClasses[align] || 'items-start';
    const justifyClass = justifyClasses[justify] || 'justify-start';

    return `
      <div class="flex ${directionClass} gap-${gap} ${alignClass} ${justifyClass} ${className}">
        <div class="stack__content contents"></div>
      </div>
    `;
  }

  render() {
    // Update stack configuration if state changes
    if (this.state.direction !== undefined || this.state.gap !== undefined ||
        this.state.align !== undefined || this.state.justify !== undefined) {

      const direction = this.state.direction !== undefined ? this.state.direction : this.props.direction || 'vertical';
      const gap = this.state.gap !== undefined ? this.state.gap : this.props.gap || 4;
      const align = this.state.align !== undefined ? this.state.align : this.props.align || 'start';
      const justify = this.state.justify !== undefined ? this.state.justify : this.props.justify || 'start';

      const directionClass = direction === 'vertical' ? 'flex-col' : 'flex-row';

      const alignClasses = {
        start: 'items-start',
        center: 'items-center',
        end: 'items-end',
        stretch: 'items-stretch'
      };

      const justifyClasses = {
        start: 'justify-start',
        center: 'justify-center',
        end: 'justify-end',
        between: 'justify-between',
        around: 'justify-around'
      };

      const alignClass = alignClasses[align] || 'items-start';
      const justifyClass = justifyClasses[justify] || 'justify-start';

      // Get current classes and rebuild
      const $container = this.$el.find('.flex');
      const baseClasses = `flex ${directionClass} gap-${gap} ${alignClass} ${justifyClass}`;

      // Preserve any additional className from props
      const className = this.props.className || '';
      $container.attr('class', `${baseClasses} ${className}`);
    }
  }
}

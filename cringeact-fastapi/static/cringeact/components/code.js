import { Component } from '../core.js';

/**
 * @typedef {Object} CodeBlockProps
 * @property {string} code - Code to display
 * @property {string} language - Programming language
 * @property {string} [title=''] - Optional title
 * @property {string} [className=''] - Additional CSS classes
 */

/**
 * CodeBlock component - Displays syntax-highlighted code with copy functionality
 */
export class CodeBlock extends Component {
  /**
   * @param {jQuery} $el
   * @param {CodeBlockProps} props
   */
  constructor($el, props, children = []) {
    super($el, props, children);
    this.$copyBtn = this.$el.find('.copy-btn');
    this.$codeContent = this.$el.find('.code-content');
    this.$languageBadge = this.$el.find('.language-badge');
    this.$title = this.$el.find('.code-title');
    this.state.copied = false;
  }

  build() {
    const { code = '', language = 'text', title = '', className = '' } = this.props;

    const languageColors = {
      'javascript': 'bg-yellow-100 text-yellow-800',
      'typescript': 'bg-blue-100 text-blue-800',
      'python': 'bg-green-100 text-green-800',
      'bash': 'bg-gray-100 text-gray-800',
      'shell': 'bg-gray-100 text-gray-800',
      'json': 'bg-purple-100 text-purple-800',
      'html': 'bg-orange-100 text-orange-800',
      'css': 'bg-pink-100 text-pink-800',
      'jsx': 'bg-cyan-100 text-cyan-800',
      'tsx': 'bg-indigo-100 text-indigo-800'
    };

    const languageLabels = {
      'javascript': 'JavaScript',
      'typescript': 'TypeScript',
      'python': 'Python',
      'bash': 'Bash',
      'shell': 'Shell',
      'json': 'JSON',
      'html': 'HTML',
      'css': 'CSS',
      'jsx': 'JSX',
      'tsx': 'TSX'
    };

    const colorClass = languageColors[language] || 'bg-gray-100 text-gray-800';
    const languageLabel = languageLabels[language] || language.toUpperCase();

    return `
      <div class="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden ${className}">
        <!-- Header -->
        <div class="flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-200">
          <div class="flex items-center space-x-3">
            <svg class="h-4 w-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            ${title ? `<span class="code-title font-medium text-gray-900">${title}</span>` : ''}
            <span class="language-badge inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${colorClass}">
              ${languageLabel}
            </span>
          </div>
          <div class="flex items-center space-x-2">
            <button class="copy-btn inline-flex items-center px-3 py-1 rounded-md text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors">
              <svg class="copy-icon h-3 w-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              <span class="copy-text">Copy</span>
            </button>
          </div>
        </div>

        <!-- Code Content -->
        <div class="relative">
          <pre class="p-4 text-sm text-gray-800 bg-gray-50 overflow-x-auto m-0"><code class="code-content font-mono">${this.escapeHtml(code)}</code></pre>
        </div>
      </div>
    `;
  }

  onMount() {
    this.$copyBtn.on('click', async () => {
      const code = this.props.code || '';
      try {
        await navigator.clipboard.writeText(code);
        this.setState({ copied: true });
        setTimeout(() => {
          this.setState({ copied: false });
        }, 2000);
      } catch (err) {
        console.error('Failed to copy code:', err);
      }
    });
  }

  render() {
    if (this.state.code !== undefined) {
      this.$codeContent.text(this.state.code);
    }

    if (this.state.copied) {
      this.$el.find('.copy-icon').html(`
        <svg class="h-3 w-3 mr-1 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
        </svg>
      `);
      this.$el.find('.copy-text').text('Copied');
    } else {
      this.$el.find('.copy-icon').html(`
        <svg class="h-3 w-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      `);
      this.$el.find('.copy-text').text('Copy');
    }
  }

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}


/**
 * @typedef {Object} CodeWithOutputProps
 * @property {string} code - Code to display
 * @property {string} language - Programming language
 * @property {string} filePath - File path to display
 * @property {string} [output=''] - Output to display
 * @property {boolean} [success=true] - Whether execution was successful
 * @property {boolean} [isExampleOutput=false] - Whether this is example output
 * @property {number} [startLine=1] - Starting line number
 * @property {string} [className=''] - Additional CSS classes
 */

/**
 * CodeWithOutput component - Displays code with optional output section
 */
export class CodeWithOutput extends Component {
  /**
   * @param {jQuery} $el
   * @param {CodeWithOutputProps} props
   */
  constructor($el, props, children = []) {
    super($el, props, children);
    this.$copyBtn = this.$el.find('.copy-btn');
    this.$codeContent = this.$el.find('.code-content');
    this.$outputContent = this.$el.find('.output-content');
    this.$filePath = this.$el.find('.file-path');
    this.state.copied = false;
  }

  build() {
    const {
      code = '',
      language = 'text',
      filePath = '',
      output = '',
      success = true,
      isExampleOutput = false,
      startLine = 1,
      className = ''
    } = this.props;

    const languageLabel = language.toUpperCase();
    const outputLabel = isExampleOutput ? 'Example Output' : 'Output';
    const statusLabel = success ? '✓ Executed' : '✗ Failed';
    const headerBgClass = success ? 'bg-green-800' : 'bg-red-800';
    const statusTextClass = success ? 'text-green-200' : 'text-red-200';

    return `
      <div style="width: fit-content; max-width: 120ch;" class="${className}">
        <!-- Code Block -->
        <div class="relative">
          <div class="bg-gray-800 text-white px-4 py-2 rounded-t-lg">
            <div class="flex items-center justify-between">
              <span class="font-medium">
                <code class="file-path bg-gray-700 px-2 py-1 rounded text-sm text-gray-300">${filePath}</code>
              </span>
              <div class="flex items-center space-x-3">
                <span class="text-xs text-gray-400 uppercase tracking-wide font-medium">
                  ${languageLabel}
                </span>
                <button class="copy-btn flex items-center space-x-1 text-gray-300 hover:text-white transition-colors">
                  <svg class="copy-icon h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  <span class="copy-text text-sm">Copy</span>
                </button>
              </div>
            </div>
          </div>

          <pre class="p-4 text-sm bg-gray-900 text-white overflow-x-auto m-0 font-mono line-numbers ${output ? '' : 'rounded-b-lg'}" style="max-height: 400px; overflow-y: auto;"><code class="code-content">${this.escapeHtml(code)}</code></pre>
        </div>

        ${output ? `
        <!-- Output Block -->
        <div class="relative">
          <div class="${headerBgClass} text-white px-4 py-2">
            <div class="flex items-center justify-between">
              <span class="font-medium">${outputLabel}</span>
              <span class="text-sm ${statusTextClass}">${statusLabel}</span>
            </div>
          </div>

          <pre class="output-content bg-black text-white p-4 font-mono text-sm rounded-b-lg overflow-auto m-0" style="max-height: 300px;">${this.escapeHtml(output)}</pre>
        </div>
        ` : ''}
      </div>
    `;
  }

  onMount() {
    this.$copyBtn.on('click', async () => {
      const code = this.props.code || '';
      try {
        await navigator.clipboard.writeText(code);
        this.setState({ copied: true });
        setTimeout(() => {
          this.setState({ copied: false });
        }, 2000);
      } catch (err) {
        console.error('Failed to copy code:', err);
      }
    });
  }

  render() {
    if (this.state.code !== undefined) {
      this.$codeContent.text(this.state.code);
    }

    if (this.state.output !== undefined) {
      this.$outputContent.text(this.state.output);
    }

    if (this.state.copied) {
      this.$el.find('.copy-text').text('Copied!');
    } else {
      this.$el.find('.copy-text').text('Copy');
    }
  }

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}


/**
 * @typedef {Object} CommandWithOutputProps
 * @property {string} command - Command to display
 * @property {string} [language='bash'] - Shell language (bash|shell|zsh|fish|powershell|cmd)
 * @property {string} [output=''] - Command output
 * @property {boolean} [success=true] - Whether command was successful
 * @property {boolean} [isExampleOutput=false] - Whether this is example output
 * @property {string} [className=''] - Additional CSS classes
 */

/**
 * CommandWithOutput component - Displays terminal-style command with output
 */
export class CommandWithOutput extends Component {
  /**
   * @param {jQuery} $el
   * @param {CommandWithOutputProps} props
   */
  constructor($el, props, children = []) {
    super($el, props, children);
    this.$copyBtn = this.$el.find('.copy-btn');
    this.$commandContent = this.$el.find('.command-content');
    this.$outputContent = this.$el.find('.output-content');
    this.state.copied = false;
  }

  build() {
    const {
      command = '',
      language = 'bash',
      output = '',
      success = true,
      isExampleOutput = false,
      className = ''
    } = this.props;

    const languageTitles = {
      'bash': 'Bash Command',
      'shell': 'Shell Command',
      'zsh': 'Zsh Command',
      'fish': 'Fish Command',
      'powershell': 'PowerShell Command',
      'cmd': 'CMD Command'
    };

    const languageTitle = languageTitles[language] || 'Shell Command';
    const outputLabel = isExampleOutput ? 'Example Output' : 'Output';
    const statusLabel = success ? '✓ Executed' : '✗ Failed';
    const headerBgClass = success ? 'bg-green-800' : 'bg-red-800';
    const statusTextClass = success ? 'text-green-200' : 'text-red-200';

    return `
      <div style="width: fit-content; max-width: 120ch;" class="${className}">
        <!-- Command Block -->
        <div class="relative">
          <div class="bg-gray-800 text-white px-4 py-2 rounded-t-lg">
            <div class="flex items-center justify-between">
              <span class="font-medium">${languageTitle}</span>
              <button class="copy-btn flex items-center space-x-1 text-gray-300 hover:text-white transition-colors">
                <svg class="copy-icon h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span class="copy-text text-sm">Copy</span>
              </button>
            </div>
          </div>

          <pre class="p-4 text-sm bg-gray-900 text-white overflow-x-auto m-0 font-mono ${output ? '' : 'rounded-b-lg'}" style="max-height: 400px; overflow-y: auto;"><code class="command-content">${this.escapeHtml(command)}</code></pre>
        </div>

        ${output ? `
        <!-- Output Block -->
        <div class="relative">
          <div class="${headerBgClass} text-white px-4 py-2">
            <div class="flex items-center justify-between">
              <span class="font-medium">${outputLabel}</span>
              <span class="text-sm ${statusTextClass}">${statusLabel}</span>
            </div>
          </div>

          <pre class="output-content bg-black text-white p-4 font-mono text-sm rounded-b-lg overflow-auto m-0" style="max-height: 300px;">${this.colorizeOutput(output)}</pre>
        </div>
        ` : ''}
      </div>
    `;
  }

  onMount() {
    this.$copyBtn.on('click', async () => {
      const command = this.props.command || '';
      try {
        await navigator.clipboard.writeText(command);
        this.setState({ copied: true });
        setTimeout(() => {
          this.setState({ copied: false });
        }, 2000);
      } catch (err) {
        console.error('Failed to copy command:', err);
      }
    });
  }

  render() {
    if (this.state.command !== undefined) {
      this.$commandContent.text(this.state.command);
    }

    if (this.state.output !== undefined) {
      this.$outputContent.html(this.colorizeOutput(this.state.output));
    }

    if (this.state.copied) {
      this.$el.find('.copy-text').text('Copied!');
    } else {
      this.$el.find('.copy-text').text('Copy');
    }
  }

  colorizeOutput(text) {
    const lines = text.split('\n');
    return lines.map(line => {
      const lowerLine = line.toLowerCase();
      let className = 'text-white';

      if (lowerLine.includes('error') || lowerLine.includes('fatal') || lowerLine.includes('critical')) {
        className = 'text-red-400';
      } else if (lowerLine.includes('warning')) {
        className = 'text-yellow-400';
      }

      return `<div class="${className}">${this.escapeHtml(line)}</div>`;
    }).join('');
  }

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}


/**
 * @typedef {Object} ApiParameter
 * @property {string} name - Parameter name
 * @property {string} type - Parameter type
 * @property {string} in - Parameter location (path|query|header|body)
 * @property {boolean} required - Whether parameter is required
 * @property {string} [description=''] - Parameter description
 */

/**
 * @typedef {Object} EndpointBlockProps
 * @property {string} method - HTTP method (GET|POST|PUT|DELETE|PATCH)
 * @property {string} path - API endpoint path
 * @property {string} summary - Endpoint summary
 * @property {string} [description=''] - Endpoint description
 * @property {string[]} [tags=[]] - Endpoint tags
 * @property {ApiParameter[]} [parameters=[]] - Endpoint parameters
 * @property {string[]} [security=[]] - Security requirements
 * @property {string} [exampleRequest=''] - Example request
 * @property {string} [exampleResponse=''] - Example response
 * @property {string} [className=''] - Additional CSS classes
 */

/**
 * EndpointBlock component - Displays API endpoint details
 */
export class EndpointBlock extends Component {
  /**
   * @param {jQuery} $el
   * @param {EndpointBlockProps} props
   */
  constructor($el, props, children = []) {
    super($el, props, children);
    this.$exampleSection = this.$el.find('.example-section');
  }

  build() {
    const {
      method = 'GET',
      path = '',
      summary = '',
      description = '',
      tags = [],
      parameters = [],
      security = [],
      exampleRequest = '',
      exampleResponse = '',
      className = ''
    } = this.props;

    const methodColors = {
      'GET': 'border-blue-500 text-blue-700 bg-blue-50',
      'POST': 'border-green-500 text-green-700 bg-green-50',
      'PUT': 'border-yellow-500 text-yellow-700 bg-yellow-50',
      'DELETE': 'border-red-500 text-red-700 bg-red-50',
      'PATCH': 'border-purple-500 text-purple-700 bg-purple-50'
    };

    const methodClass = methodColors[method.toUpperCase()] || 'border-gray-500 text-gray-700 bg-gray-50';
    const isSecured = security.includes('bearerAuth');

    return `
      <div class="bg-white border border-gray-200 rounded-lg overflow-hidden ${className}">
        <!-- Endpoint Header -->
        <div class="p-6 border-b border-gray-200">
          <div class="flex items-start justify-between">
            <div class="flex-1">
              <div class="flex items-center space-x-3 mb-2">
                <span class="px-3 py-1 text-xs font-bold rounded border ${methodClass}">
                  ${method.toUpperCase()}
                </span>
                <code class="text-lg font-mono text-gray-900 bg-gray-100 px-3 py-1 rounded">
                  ${path}
                </code>
              </div>
              <h3 class="text-xl font-semibold text-gray-900 mb-2">${summary}</h3>
              ${description ? `<p class="text-gray-600">${description}</p>` : ''}
            </div>
            <div class="flex items-center space-x-2 ml-4">
              ${isSecured ? `
                <div class="flex items-center space-x-1 text-orange-600">
                  <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  <span class="text-sm font-medium">Auth Required</span>
                </div>
              ` : `
                <div class="flex items-center space-x-1 text-green-600">
                  <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span class="text-sm font-medium">Public</span>
                </div>
              `}
            </div>
          </div>
        </div>

        <!-- Endpoint Details -->
        <div class="p-6 space-y-6">
          ${tags.length > 0 ? `
          <!-- Tags -->
          <div>
            <h4 class="text-sm font-semibold text-gray-900 mb-2 flex items-center">
              <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
              Tags
            </h4>
            <div class="flex flex-wrap gap-2">
              ${tags.map(tag => `
                <span class="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">${tag}</span>
              `).join('')}
            </div>
          </div>
          ` : ''}

          ${parameters.length > 0 ? `
          <!-- Parameters -->
          <div>
            <h4 class="text-sm font-semibold text-gray-900 mb-3 flex items-center">
              <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
              Parameters
            </h4>
            <div class="overflow-x-auto">
              <table class="min-w-full border border-gray-200 rounded-lg">
                <thead class="bg-gray-50">
                  <tr>
                    <th class="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                    <th class="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                    <th class="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Location</th>
                    <th class="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Required</th>
                    <th class="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-200">
                  ${parameters.map(param => `
                    <tr class="hover:bg-gray-50">
                      <td class="px-4 py-2 text-sm font-mono text-gray-900">${param.name}</td>
                      <td class="px-4 py-2 text-sm text-gray-600">${param.type}</td>
                      <td class="px-4 py-2 text-sm text-gray-600">${param.in}</td>
                      <td class="px-4 py-2 text-sm">
                        ${param.required
                          ? '<span class="text-red-600 font-medium">Required</span>'
                          : '<span class="text-gray-500">Optional</span>'
                        }
                      </td>
                      <td class="px-4 py-2 text-sm text-gray-600">${param.description || 'No description'}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
          ` : ''}

          ${exampleRequest ? `
          <!-- Example Request -->
          <div class="example-section">
            <h4 class="text-sm font-semibold text-gray-900 mb-3 flex items-center">
              <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
              Example Request
            </h4>
            <div class="example-request"></div>
          </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  onMount() {
    // If example request/response exists, create CommandWithOutput component
    if (this.props.exampleRequest) {
      const $exampleContainer = this.$el.find('.example-request');
      const exampleComponent = new CommandWithOutput(
        $exampleContainer,
        {
          command: this.props.exampleRequest,
          language: 'bash',
          output: this.props.exampleResponse || '',
          isExampleOutput: true,
          success: true
        }
      );
      $exampleContainer.html(exampleComponent.build());
      exampleComponent.onMount();
    }
  }

  render() {
    // Update dynamic content if needed
    if (this.state.exampleRequest !== undefined || this.state.exampleResponse !== undefined) {
      const $exampleContainer = this.$el.find('.example-request');
      if ($exampleContainer.length) {
        const exampleComponent = new CommandWithOutput(
          $exampleContainer,
          {
            command: this.state.exampleRequest || this.props.exampleRequest,
            language: 'bash',
            output: this.state.exampleResponse || this.props.exampleResponse || '',
            isExampleOutput: true,
            success: true
          }
        );
        $exampleContainer.html(exampleComponent.build());
        exampleComponent.onMount();
      }
    }
  }
}

import { Component } from '../../js/cringeact.js';
import { Button } from '../../js/components/Button.js';
import { Card } from '../../js/components/Card.js';
import { CodeBlock } from '../../js/components/CodeBlock.js';
import { Alert } from '../../js/components/Alert.js';
import { Spinner } from '../../js/components/Spinner.js';
import { Table } from '../../js/components/Table.js';
import { Tabs } from '../../js/components/Tabs.js';
import { Badge } from '../../js/components/Badge.js';
import { EndpointBlock } from '../../js/components/EndpointBlock.js';

/**
 * API Client for fetching API documentation
 */
class ApiClient {
    constructor(baseUrl = '') {
        this.baseUrl = baseUrl;
    }

    async getApiEndpoints() {
        const response = await fetch(`${this.baseUrl}/api/docs/endpoints`);
        if (!response.ok) {
            throw new Error(`Failed to fetch API endpoints: ${response.statusText}`);
        }
        return response.json();
    }
}

/**
 * Main API Reference component
 */
class ApiReference extends Component {
    constructor() {
        super();
        this.state = {
            apiDocs: null,
            loading: true,
            error: null,
            selectedTag: 'all',
            selectedTab: 'components'
        };
        this.apiClient = new ApiClient();
    }

    async componentDidMount() {
        await this.fetchApiDocs();
    }

    async fetchApiDocs() {
        try {
            this.setState({ loading: true, error: null });
            const docs = await this.apiClient.getApiEndpoints();
            this.setState({ apiDocs: docs, loading: false });
        } catch (err) {
            this.setState({
                error: err.message || 'Failed to load API documentation',
                loading: false
            });
        }
    }

    getMethodColor(method) {
        const colors = {
            GET: 'success',
            POST: 'primary',
            PUT: 'warning',
            DELETE: 'danger',
            PATCH: 'info'
        };
        return colors[method] || 'secondary';
    }

    generateExampleRequest(endpoint) {
        const hasAuth = endpoint.security?.includes('bearerAuth');
        const hasBody = endpoint.method !== 'GET' && endpoint.requestBody;

        // Replace path parameters with example values
        let examplePath = endpoint.path;
        const pathParams = endpoint.parameters?.filter(param => param.in === 'path') || [];

        pathParams.forEach(param => {
            const exampleValue = param.example || (param.type === 'integer' ? '1' : 'example');
            examplePath = examplePath.replace(`{${param.name}}`, exampleValue.toString());
        });

        let example = `curl -X ${endpoint.method} "${examplePath}" \\`;

        if (hasAuth) {
            example += `\n  -H "Authorization: Bearer YOUR_TOKEN" \\`;
        }

        example += `\n  -H "Content-Type: application/json"`;

        if (hasBody && endpoint.requestBody?.content?.['application/json']?.example) {
            const bodyExample = JSON.stringify(endpoint.requestBody.content['application/json'].example, null, 2);
            example += ` \\\n  -d '${bodyExample}'`;
        }

        return example;
    }

    generateExampleResponse(endpoint) {
        // Only use examples from the backend OpenAPI schema
        if (endpoint.examples?.response) {
            return JSON.stringify(endpoint.examples.response, null, 2);
        }

        // Check if responses exist and have the expected structure
        if (endpoint.responses) {
            const successResponse = endpoint.responses['200'] || endpoint.responses['201'];
            if (successResponse?.content?.['application/json']?.example) {
                return JSON.stringify(successResponse.content['application/json'].example, null, 2);
            }
        }

        return '';
    }

    renderComponentApi() {
        const components = [
            {
                category: 'Forms',
                items: [
                    {
                        name: 'Button',
                        description: 'Interactive button component with multiple variants and sizes',
                        props: [
                            { name: 'variant', type: 'string', default: 'primary', description: 'Button style variant (primary, secondary, success, danger, warning, info)' },
                            { name: 'size', type: 'string', default: 'md', description: 'Button size (sm, md, lg)' },
                            { name: 'disabled', type: 'boolean', default: 'false', description: 'Whether the button is disabled' },
                            { name: 'loading', type: 'boolean', default: 'false', description: 'Show loading spinner' },
                            { name: 'onClick', type: 'function', default: 'null', description: 'Click handler function' }
                        ],
                        example: `const btn = new Button({
  variant: 'primary',
  size: 'md',
  onClick: () => alert('Clicked!')
});
btn.setContent('Click Me');`
                    },
                    {
                        name: 'Input',
                        description: 'Text input field with validation and error states',
                        props: [
                            { name: 'type', type: 'string', default: 'text', description: 'Input type (text, email, password, number, tel, url)' },
                            { name: 'placeholder', type: 'string', default: '""', description: 'Placeholder text' },
                            { name: 'value', type: 'string', default: '""', description: 'Input value' },
                            { name: 'disabled', type: 'boolean', default: 'false', description: 'Whether the input is disabled' },
                            { name: 'error', type: 'string', default: 'null', description: 'Error message to display' },
                            { name: 'onChange', type: 'function', default: 'null', description: 'Change handler function' }
                        ],
                        example: `const input = new Input({
  type: 'email',
  placeholder: 'Enter your email',
  onChange: (value) => console.log(value)
});`
                    },
                    {
                        name: 'TextArea',
                        description: 'Multi-line text input field',
                        props: [
                            { name: 'placeholder', type: 'string', default: '""', description: 'Placeholder text' },
                            { name: 'value', type: 'string', default: '""', description: 'TextArea value' },
                            { name: 'rows', type: 'number', default: '4', description: 'Number of visible rows' },
                            { name: 'disabled', type: 'boolean', default: 'false', description: 'Whether the textarea is disabled' },
                            { name: 'onChange', type: 'function', default: 'null', description: 'Change handler function' }
                        ],
                        example: `const textarea = new TextArea({
  rows: 6,
  placeholder: 'Enter description',
  onChange: (value) => console.log(value)
});`
                    },
                    {
                        name: 'Select',
                        description: 'Dropdown select component',
                        props: [
                            { name: 'options', type: 'array', default: '[]', description: 'Array of {value, label} objects' },
                            { name: 'value', type: 'string', default: '""', description: 'Selected value' },
                            { name: 'placeholder', type: 'string', default: '"Select..."', description: 'Placeholder text' },
                            { name: 'disabled', type: 'boolean', default: 'false', description: 'Whether the select is disabled' },
                            { name: 'onChange', type: 'function', default: 'null', description: 'Change handler function' }
                        ],
                        example: `const select = new Select({
  options: [
    { value: '1', label: 'Option 1' },
    { value: '2', label: 'Option 2' }
  ],
  onChange: (value) => console.log(value)
});`
                    },
                    {
                        name: 'Checkbox',
                        description: 'Checkbox input with label',
                        props: [
                            { name: 'checked', type: 'boolean', default: 'false', description: 'Whether the checkbox is checked' },
                            { name: 'label', type: 'string', default: '""', description: 'Label text' },
                            { name: 'disabled', type: 'boolean', default: 'false', description: 'Whether the checkbox is disabled' },
                            { name: 'onChange', type: 'function', default: 'null', description: 'Change handler function' }
                        ],
                        example: `const checkbox = new Checkbox({
  label: 'I agree to terms',
  onChange: (checked) => console.log(checked)
});`
                    }
                ]
            },
            {
                category: 'Data',
                items: [
                    {
                        name: 'StatCard',
                        description: 'Display statistical information with icon and trend',
                        props: [
                            { name: 'title', type: 'string', default: '""', description: 'Card title' },
                            { name: 'value', type: 'string|number', default: '""', description: 'Main value to display' },
                            { name: 'icon', type: 'string', default: 'null', description: 'Icon name or HTML' },
                            { name: 'trend', type: 'string', default: 'null', description: 'Trend indicator (up/down)' },
                            { name: 'trendValue', type: 'string', default: 'null', description: 'Trend value text' }
                        ],
                        example: `const statCard = new StatCard({
  title: 'Total Users',
  value: '1,234',
  icon: '👥',
  trend: 'up',
  trendValue: '+12%'
});`
                    },
                    {
                        name: 'Table',
                        description: 'Data table with sorting and pagination',
                        props: [
                            { name: 'columns', type: 'array', default: '[]', description: 'Array of column definitions' },
                            { name: 'data', type: 'array', default: '[]', description: 'Array of row data objects' },
                            { name: 'sortable', type: 'boolean', default: 'false', description: 'Enable column sorting' },
                            { name: 'striped', type: 'boolean', default: 'false', description: 'Alternate row colors' },
                            { name: 'hover', type: 'boolean', default: 'false', description: 'Highlight on hover' }
                        ],
                        example: `const table = new Table({
  columns: [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'age', label: 'Age', sortable: true }
  ],
  data: [
    { name: 'John', age: 30 },
    { name: 'Jane', age: 25 }
  ],
  striped: true,
  hover: true
});`
                    },
                    {
                        name: 'List',
                        description: 'Display items in a list format',
                        props: [
                            { name: 'items', type: 'array', default: '[]', description: 'Array of items to display' },
                            { name: 'ordered', type: 'boolean', default: 'false', description: 'Use ordered list (ol) instead of unordered (ul)' },
                            { name: 'variant', type: 'string', default: 'default', description: 'List style variant' }
                        ],
                        example: `const list = new List({
  items: ['Item 1', 'Item 2', 'Item 3'],
  ordered: false
});`
                    },
                    {
                        name: 'Badge',
                        description: 'Small label or status indicator',
                        props: [
                            { name: 'variant', type: 'string', default: 'primary', description: 'Badge color variant' },
                            { name: 'size', type: 'string', default: 'md', description: 'Badge size (sm, md, lg)' },
                            { name: 'pill', type: 'boolean', default: 'false', description: 'Use pill shape' }
                        ],
                        example: `const badge = new Badge({
  variant: 'success',
  pill: true
});
badge.setContent('Active');`
                    }
                ]
            },
            {
                category: 'Layout',
                items: [
                    {
                        name: 'Card',
                        description: 'Container component with header, body, and footer sections',
                        props: [
                            { name: 'title', type: 'string', default: 'null', description: 'Card header title' },
                            { name: 'footer', type: 'string|Component', default: 'null', description: 'Card footer content' },
                            { name: 'variant', type: 'string', default: 'default', description: 'Card style variant' }
                        ],
                        example: `const card = new Card({
  title: 'Card Title'
});
card.setContent('Card body content');`
                    },
                    {
                        name: 'Container',
                        description: 'Responsive container with max-width constraint',
                        props: [
                            { name: 'fluid', type: 'boolean', default: 'false', description: 'Full width container' },
                            { name: 'size', type: 'string', default: 'md', description: 'Container max-width (sm, md, lg, xl)' }
                        ],
                        example: `const container = new Container({
  size: 'lg'
});
container.setContent('Content');`
                    },
                    {
                        name: 'Grid',
                        description: 'CSS Grid layout component',
                        props: [
                            { name: 'columns', type: 'number', default: '12', description: 'Number of grid columns' },
                            { name: 'gap', type: 'string', default: '1rem', description: 'Gap between grid items' },
                            { name: 'responsive', type: 'boolean', default: 'true', description: 'Enable responsive behavior' }
                        ],
                        example: `const grid = new Grid({
  columns: 3,
  gap: '2rem'
});
grid.addChild(child1);
grid.addChild(child2);`
                    },
                    {
                        name: 'Stack',
                        description: 'Flexbox layout for stacking components',
                        props: [
                            { name: 'direction', type: 'string', default: 'vertical', description: 'Stack direction (vertical, horizontal)' },
                            { name: 'gap', type: 'string', default: '1rem', description: 'Gap between items' },
                            { name: 'align', type: 'string', default: 'stretch', description: 'Align items (start, center, end, stretch)' }
                        ],
                        example: `const stack = new Stack({
  direction: 'horizontal',
  gap: '1rem',
  align: 'center'
});`
                    }
                ]
            },
            {
                category: 'Navigation',
                items: [
                    {
                        name: 'Navigation',
                        description: 'Top navigation bar component',
                        props: [
                            { name: 'brand', type: 'string|Component', default: 'null', description: 'Brand logo or text' },
                            { name: 'items', type: 'array', default: '[]', description: 'Navigation items' },
                            { name: 'sticky', type: 'boolean', default: 'false', description: 'Sticky positioning' }
                        ],
                        example: `const nav = new Navigation({
  brand: 'My App',
  items: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' }
  ],
  sticky: true
});`
                    },
                    {
                        name: 'Tabs',
                        description: 'Tabbed interface component',
                        props: [
                            { name: 'tabs', type: 'array', default: '[]', description: 'Array of tab objects with id and label' },
                            { name: 'activeTab', type: 'string', default: 'null', description: 'Currently active tab ID' },
                            { name: 'onChange', type: 'function', default: 'null', description: 'Tab change handler' }
                        ],
                        example: `const tabs = new Tabs({
  tabs: [
    { id: 'tab1', label: 'Tab 1' },
    { id: 'tab2', label: 'Tab 2' }
  ],
  activeTab: 'tab1',
  onChange: (tabId) => console.log(tabId)
});`
                    },
                    {
                        name: 'Breadcrumb',
                        description: 'Breadcrumb navigation component',
                        props: [
                            { name: 'items', type: 'array', default: '[]', description: 'Breadcrumb items with label and href' },
                            { name: 'separator', type: 'string', default: '/', description: 'Separator character' }
                        ],
                        example: `const breadcrumb = new Breadcrumb({
  items: [
    { label: 'Home', href: '/' },
    { label: 'Docs', href: '/docs' },
    { label: 'API' }
  ]
});`
                    }
                ]
            },
            {
                category: 'Code',
                items: [
                    {
                        name: 'CodeBlock',
                        description: 'Syntax-highlighted code display',
                        props: [
                            { name: 'code', type: 'string', default: '""', description: 'Code to display' },
                            { name: 'language', type: 'string', default: 'javascript', description: 'Programming language' },
                            { name: 'showLineNumbers', type: 'boolean', default: 'false', description: 'Show line numbers' },
                            { name: 'copyable', type: 'boolean', default: 'true', description: 'Show copy button' }
                        ],
                        example: `const codeBlock = new CodeBlock({
  code: 'console.log("Hello");',
  language: 'javascript',
  showLineNumbers: true
});`
                    },
                    {
                        name: 'CodeWithOutput',
                        description: 'Code block with corresponding output',
                        props: [
                            { name: 'code', type: 'string', default: '""', description: 'Code to display' },
                            { name: 'output', type: 'string', default: '""', description: 'Output to display' },
                            { name: 'language', type: 'string', default: 'javascript', description: 'Programming language' }
                        ],
                        example: `const codeWithOutput = new CodeWithOutput({
  code: 'print("Hello")',
  output: 'Hello',
  language: 'python'
});`
                    },
                    {
                        name: 'CommandWithOutput',
                        description: 'Terminal command with output',
                        props: [
                            { name: 'command', type: 'string', default: '""', description: 'Command to display' },
                            { name: 'output', type: 'string', default: '""', description: 'Command output' }
                        ],
                        example: `const cmd = new CommandWithOutput({
  command: 'npm install',
  output: 'added 42 packages'
});`
                    },
                    {
                        name: 'EndpointBlock',
                        description: 'API endpoint documentation block',
                        props: [
                            { name: 'endpoint', type: 'object', default: '{}', description: 'Endpoint data object' },
                            { name: 'generateExampleRequest', type: 'function', default: 'null', description: 'Function to generate request example' },
                            { name: 'generateExampleResponse', type: 'function', default: 'null', description: 'Function to generate response example' },
                            { name: 'getMethodColor', type: 'function', default: 'null', description: 'Function to get method badge color' }
                        ],
                        example: `const endpointBlock = new EndpointBlock({
  endpoint: endpointData,
  generateExampleRequest: (ep) => '...',
  generateExampleResponse: (ep) => '...',
  getMethodColor: (method) => 'success'
});`
                    }
                ]
            },
            {
                category: 'Charts',
                items: [
                    {
                        name: 'LineChart',
                        description: 'Line chart visualization using Chart.js',
                        props: [
                            { name: 'data', type: 'object', default: '{}', description: 'Chart.js data object' },
                            { name: 'options', type: 'object', default: '{}', description: 'Chart.js options object' },
                            { name: 'height', type: 'string', default: '300px', description: 'Chart height' }
                        ],
                        example: `const lineChart = new LineChart({
  data: {
    labels: ['Jan', 'Feb', 'Mar'],
    datasets: [{
      label: 'Sales',
      data: [12, 19, 3]
    }]
  }
});`
                    },
                    {
                        name: 'PieChart',
                        description: 'Pie chart visualization using Chart.js',
                        props: [
                            { name: 'data', type: 'object', default: '{}', description: 'Chart.js data object' },
                            { name: 'options', type: 'object', default: '{}', description: 'Chart.js options object' },
                            { name: 'height', type: 'string', default: '300px', description: 'Chart height' }
                        ],
                        example: `const pieChart = new PieChart({
  data: {
    labels: ['Red', 'Blue', 'Yellow'],
    datasets: [{
      data: [300, 50, 100]
    }]
  }
});`
                    },
                    {
                        name: 'BarChart',
                        description: 'Bar chart visualization using Chart.js',
                        props: [
                            { name: 'data', type: 'object', default: '{}', description: 'Chart.js data object' },
                            { name: 'options', type: 'object', default: '{}', description: 'Chart.js options object' },
                            { name: 'height', type: 'string', default: '300px', description: 'Chart height' }
                        ],
                        example: `const barChart = new BarChart({
  data: {
    labels: ['Q1', 'Q2', 'Q3', 'Q4'],
    datasets: [{
      label: 'Revenue',
      data: [40, 50, 60, 70]
    }]
  }
});`
                    }
                ]
            },
            {
                category: 'Feedback',
                items: [
                    {
                        name: 'Alert',
                        description: 'Alert message component',
                        props: [
                            { name: 'variant', type: 'string', default: 'info', description: 'Alert type (success, danger, warning, info)' },
                            { name: 'dismissible', type: 'boolean', default: 'false', description: 'Show close button' },
                            { name: 'title', type: 'string', default: 'null', description: 'Alert title' },
                            { name: 'onClose', type: 'function', default: 'null', description: 'Close handler' }
                        ],
                        example: `const alert = new Alert({
  variant: 'success',
  title: 'Success!',
  dismissible: true
});
alert.setContent('Operation completed');`
                    },
                    {
                        name: 'Toast',
                        description: 'Toast notification component',
                        props: [
                            { name: 'message', type: 'string', default: '""', description: 'Toast message' },
                            { name: 'variant', type: 'string', default: 'info', description: 'Toast variant' },
                            { name: 'duration', type: 'number', default: '3000', description: 'Auto-dismiss duration (ms)' },
                            { name: 'position', type: 'string', default: 'top-right', description: 'Toast position' }
                        ],
                        example: `const toast = new Toast({
  message: 'Saved successfully!',
  variant: 'success',
  duration: 3000
});
toast.show();`
                    },
                    {
                        name: 'Modal',
                        description: 'Modal dialog component',
                        props: [
                            { name: 'title', type: 'string', default: 'null', description: 'Modal title' },
                            { name: 'size', type: 'string', default: 'md', description: 'Modal size (sm, md, lg)' },
                            { name: 'closeOnBackdrop', type: 'boolean', default: 'true', description: 'Close when clicking backdrop' },
                            { name: 'onClose', type: 'function', default: 'null', description: 'Close handler' }
                        ],
                        methods: [
                            { name: 'show()', description: 'Show the modal' },
                            { name: 'hide()', description: 'Hide the modal' }
                        ],
                        example: `const modal = new Modal({
  title: 'Confirm Action',
  size: 'md'
});
modal.setContent('Are you sure?');
modal.show();`
                    },
                    {
                        name: 'Spinner',
                        description: 'Loading spinner component',
                        props: [
                            { name: 'size', type: 'string', default: 'md', description: 'Spinner size (sm, md, lg)' },
                            { name: 'variant', type: 'string', default: 'primary', description: 'Spinner color variant' }
                        ],
                        example: `const spinner = new Spinner({
  size: 'lg',
  variant: 'primary'
});`
                    }
                ]
            }
        ];

        const categoryCards = components.map(category => {
            const componentCards = category.items.map(component => {
                // Create props table
                const propsTable = new Table({
                    columns: [
                        { key: 'name', label: 'Prop' },
                        { key: 'type', label: 'Type' },
                        { key: 'default', label: 'Default' },
                        { key: 'description', label: 'Description' }
                    ],
                    data: component.props,
                    striped: true,
                    hover: true
                });

                // Create example code block
                const exampleBlock = new CodeBlock({
                    code: component.example,
                    language: 'javascript',
                    showLineNumbers: false,
                    copyable: true
                });

                const card = new Card({
                    title: component.name
                });

                const content = document.createElement('div');
                content.className = 'space-y-4';

                const description = document.createElement('p');
                description.className = 'text-gray-600';
                description.textContent = component.description;
                content.appendChild(description);

                const propsTitle = document.createElement('h4');
                propsTitle.className = 'font-semibold text-gray-900 mt-4 mb-2';
                propsTitle.textContent = 'Props';
                content.appendChild(propsTitle);
                content.appendChild(propsTable.render());

                if (component.methods) {
                    const methodsTitle = document.createElement('h4');
                    methodsTitle.className = 'font-semibold text-gray-900 mt-4 mb-2';
                    methodsTitle.textContent = 'Methods';
                    content.appendChild(methodsTitle);

                    const methodsList = document.createElement('ul');
                    methodsList.className = 'list-disc list-inside space-y-1 text-gray-600';
                    component.methods.forEach(method => {
                        const li = document.createElement('li');
                        li.innerHTML = `<code class="text-sm bg-gray-100 px-1 py-0.5 rounded">${method.name}</code> - ${method.description}`;
                        methodsList.appendChild(li);
                    });
                    content.appendChild(methodsList);
                }

                const exampleTitle = document.createElement('h4');
                exampleTitle.className = 'font-semibold text-gray-900 mt-4 mb-2';
                exampleTitle.textContent = 'Example';
                content.appendChild(exampleTitle);
                content.appendChild(exampleBlock.render());

                card.setContent(content);
                return card;
            });

            const categorySection = document.createElement('div');
            categorySection.className = 'space-y-6';

            const categoryTitle = document.createElement('h2');
            categoryTitle.className = 'text-2xl font-bold text-gray-900 mb-4';
            categoryTitle.textContent = category.category;
            categorySection.appendChild(categoryTitle);

            componentCards.forEach(card => {
                categorySection.appendChild(card.render());
            });

            return categorySection;
        });

        const container = document.createElement('div');
        container.className = 'space-y-8';
        categoryCards.forEach(section => container.appendChild(section));
        return container;
    }

    renderBackendApi() {
        const { apiDocs, selectedTag } = this.state;

        if (!apiDocs) {
            return document.createElement('div');
        }

        const filteredEndpoints = apiDocs.endpoints.filter(endpoint =>
            selectedTag === 'all' || endpoint.tags.includes(selectedTag)
        );

        const availableTags = Array.from(
            new Set(apiDocs.endpoints.flatMap(endpoint => endpoint.tags))
        );

        const container = document.createElement('div');
        container.className = 'space-y-6';

        // Tag filter
        const filterCard = new Card({
            title: 'Filter by Category'
        });

        const filterButtons = document.createElement('div');
        filterButtons.className = 'flex flex-wrap gap-2';

        const allButton = new Button({
            variant: selectedTag === 'all' ? 'primary' : 'secondary',
            size: 'sm',
            onClick: () => this.setState({ selectedTag: 'all' })
        });
        allButton.setContent(`All Endpoints (${apiDocs.endpoints.length})`);
        filterButtons.appendChild(allButton.render());

        availableTags.forEach(tag => {
            const tagButton = new Button({
                variant: selectedTag === tag ? 'primary' : 'secondary',
                size: 'sm',
                onClick: () => this.setState({ selectedTag: tag })
            });
            const count = apiDocs.endpoints.filter(e => e.tags.includes(tag)).length;
            tagButton.setContent(`${tag} (${count})`);
            filterButtons.appendChild(tagButton.render());
        });

        filterCard.setContent(filterButtons);
        container.appendChild(filterCard.render());

        // Endpoints
        if (filteredEndpoints.length === 0) {
            const emptyState = document.createElement('div');
            emptyState.className = 'text-center py-12';
            emptyState.innerHTML = `
                <div class="text-gray-400 text-5xl mb-4">📄</div>
                <h3 class="text-lg font-semibold text-gray-900 mb-2">No endpoints found</h3>
                <p class="text-gray-600">
                    ${selectedTag === 'all'
                        ? 'No API endpoints are available.'
                        : `No endpoints found for the "${selectedTag}" category.`}
                </p>
            `;
            container.appendChild(emptyState);
        } else {
            filteredEndpoints.forEach(endpoint => {
                const endpointBlock = new EndpointBlock({
                    endpoint,
                    generateExampleRequest: this.generateExampleRequest.bind(this),
                    generateExampleResponse: this.generateExampleResponse.bind(this),
                    getMethodColor: this.getMethodColor.bind(this)
                });
                container.appendChild(endpointBlock.render());
            });
        }

        return container;
    }

    render() {
        const { loading, error, selectedTab } = this.state;

        const container = document.createElement('div');
        container.className = 'max-w-6xl mx-auto p-6 space-y-8';

        // Header
        const header = document.createElement('div');
        header.className = 'text-center space-y-4';
        header.innerHTML = `
            <h1 class="text-4xl font-bold text-gray-900">API Reference</h1>
            <p class="text-lg text-gray-600 max-w-3xl mx-auto">
                Complete reference for Cringeact components and backend API endpoints.
                Browse component APIs with props, methods, and examples, or explore backend endpoints
                with request/response schemas.
            </p>
        `;
        container.appendChild(header);

        // Tabs
        const tabs = new Tabs({
            tabs: [
                { id: 'components', label: 'Component API' },
                { id: 'backend', label: 'Backend API' }
            ],
            activeTab: selectedTab,
            onChange: (tabId) => this.setState({ selectedTab: tabId })
        });
        container.appendChild(tabs.render());

        // Content
        const content = document.createElement('div');
        content.className = 'mt-6';

        if (selectedTab === 'components') {
            content.appendChild(this.renderComponentApi());
        } else {
            if (loading) {
                const loadingDiv = document.createElement('div');
                loadingDiv.className = 'flex items-center justify-center py-16';
                const spinner = new Spinner({ size: 'lg', variant: 'primary' });
                loadingDiv.appendChild(spinner.render());
                const loadingText = document.createElement('p');
                loadingText.className = 'ml-4 text-gray-600';
                loadingText.textContent = 'Loading API documentation...';
                loadingDiv.appendChild(loadingText);
                content.appendChild(loadingDiv);
            } else if (error) {
                const errorAlert = new Alert({
                    variant: 'danger',
                    title: 'Error Loading API Documentation',
                    dismissible: false
                });
                errorAlert.setContent(error);
                const errorContainer = document.createElement('div');
                errorContainer.appendChild(errorAlert.render());
                const retryButton = new Button({
                    variant: 'danger',
                    onClick: () => this.fetchApiDocs()
                });
                retryButton.setContent('Retry');
                const buttonWrapper = document.createElement('div');
                buttonWrapper.className = 'mt-4';
                buttonWrapper.appendChild(retryButton.render());
                errorContainer.appendChild(buttonWrapper);
                content.appendChild(errorContainer);
            } else {
                content.appendChild(this.renderBackendApi());
            }
        }

        container.appendChild(content);
        return container;
    }
}

// Initialize the application
const app = new ApiReference();
document.getElementById('app').appendChild(app.render());

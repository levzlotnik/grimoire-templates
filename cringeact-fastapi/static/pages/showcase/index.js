import { createComponent, useState, html } from '../../lib/cringeact.js';
import { Tabs } from '../../components/Tabs.js';
import { ButtonsShowcase } from './views/ButtonsShowcase.js';
import { FormsShowcase } from './views/FormsShowcase.js';
import { AlertsShowcase } from './views/AlertsShowcase.js';
import { TablesShowcase } from './views/TablesShowcase.js';
import { CardsShowcase } from './views/CardsShowcase.js';
import { ModalsShowcase } from './views/ModalsShowcase.js';
import { NavigationShowcase } from './views/NavigationShowcase.js';
import { FeedbackShowcase } from './views/FeedbackShowcase.js';

/**
 * Showcase Component
 * Tab-based navigation for component showcase with hash-based routing
 */
const Showcase = createComponent('Showcase', () => {
    // Initialize active tab from URL hash or default to 'buttons'
    const getInitialTab = () => {
        const hash = window.location.hash.slice(1); // Remove '#' prefix
        const validTabs = ['buttons', 'forms', 'alerts', 'tables', 'cards', 'modals', 'navigation', 'feedback'];
        return validTabs.includes(hash) ? hash : 'buttons';
    };

    const [activeTab, setActiveTab] = useState(getInitialTab());
    const [showCode, setShowCode] = useState({});

    // Form states
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        category: '',
        newsletter: false,
        plan: 'basic',
        message: ''
    });
    const [showPassword, setShowPassword] = useState(false);

    // Alert states
    const [alerts, setAlerts] = useState({
        success: true,
        error: true,
        warning: true,
        info: true
    });

    // Modal states
    const [modals, setModals] = useState({
        basic: false,
        confirmation: false,
        form: false
    });

    // Table states
    const [tableData] = useState([
        { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'active', actions: '' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'active', actions: '' },
        { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User', status: 'inactive', actions: '' },
        { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'Moderator', status: 'pending', actions: '' }
    ]);
    const [sortField, setSortField] = useState('name');
    const [sortDirection, setSortDirection] = useState('asc');
    const [currentPage, setCurrentPage] = useState(1);

    // Navigation states
    const [currentBreadcrumb, setCurrentBreadcrumb] = useState(['Home', 'Components', 'Showcase']);
    const [navTab, setNavTab] = useState('tab1');

    // Feedback states
    const [progress, setProgress] = useState(65);
    const [isLoading, setIsLoading] = useState(false);

    // Tab definitions with icons (using Unicode symbols as placeholder for lucide icons)
    const tabs = [
        { id: 'buttons', label: 'Buttons', icon: '+' },
        { id: 'forms', label: 'Forms', icon: '✎' },
        { id: 'alerts', label: 'Alerts', icon: '⚠' },
        { id: 'tables', label: 'Tables', icon: '☰' },
        { id: 'cards', label: 'Cards', icon: '★' },
        { id: 'modals', label: 'Modals', icon: '💬' },
        { id: 'navigation', label: 'Navigation', icon: '≡' },
        { id: 'feedback', label: 'Feedback', icon: '⟳' }
    ];

    // Handle tab changes and update URL hash
    const handleTabChange = (tabId) => {
        setActiveTab(tabId);
        window.location.hash = `#${tabId}`;
    };

    // Listen for hash changes (browser back/forward)
    window.addEventListener('hashchange', () => {
        const newTab = getInitialTab();
        setActiveTab(newTab);
    });

    // Toggle code visibility
    const toggleCode = (title) => {
        setShowCode(prev => ({ ...prev, [title]: !prev[title] }));
    };

    // ComponentSection helper - shared by all showcase views
    const ComponentSection = ({ title, children, codeExample }) => html`
        <div class="mb-8">
            <div class="flex items-center justify-between mb-4">
                <h3 class="text-lg font-semibold text-gray-900">${title}</h3>
                ${codeExample ? html`
                    <button
                        onclick=${() => toggleCode(title)}
                        class="text-sm text-blue-600 hover:text-blue-700"
                    >
                        ${showCode[title] ? 'Hide Code' : 'Show Code'}
                    </button>
                ` : ''}
            </div>
            <div class="bg-white rounded-lg border border-gray-200 p-6 mb-4">
                ${children}
            </div>
            ${codeExample && showCode[title] ? html`
                <${CodeBlock}
                    code=${codeExample}
                    language="javascript"
                    title="${title} Example"
                />
            ` : ''}
        </div>
    `;

    // Render appropriate showcase view based on active tab (lazy loading pattern)
    const renderTabContent = () => {
        switch (activeTab) {
            case 'buttons':
                return html`<${ButtonsShowcase} ComponentSection=${ComponentSection} />`;

            case 'forms':
                return html`<${FormsShowcase}
                    ComponentSection=${ComponentSection}
                    formData=${formData}
                    setFormData=${setFormData}
                    showPassword=${showPassword}
                    setShowPassword=${setShowPassword}
                />`;

            case 'alerts':
                return html`<${AlertsShowcase}
                    ComponentSection=${ComponentSection}
                    alerts=${alerts}
                    setAlerts=${setAlerts}
                />`;

            case 'tables':
                return html`<${TablesShowcase}
                    ComponentSection=${ComponentSection}
                    tableData=${tableData}
                    sortField=${sortField}
                    setSortField=${setSortField}
                    sortDirection=${sortDirection}
                    setSortDirection=${setSortDirection}
                    currentPage=${currentPage}
                    setCurrentPage=${setCurrentPage}
                />`;

            case 'cards':
                return html`<${CardsShowcase} ComponentSection=${ComponentSection} />`;

            case 'modals':
                return html`<${ModalsShowcase}
                    ComponentSection=${ComponentSection}
                    modals=${modals}
                    setModals=${setModals}
                />`;

            case 'navigation':
                return html`<${NavigationShowcase}
                    ComponentSection=${ComponentSection}
                    currentBreadcrumb=${currentBreadcrumb}
                    setCurrentBreadcrumb=${setCurrentBreadcrumb}
                    navTab=${navTab}
                    setNavTab=${setNavTab}
                    currentPage=${currentPage}
                    setCurrentPage=${setCurrentPage}
                />`;

            case 'feedback':
                return html`<${FeedbackShowcase}
                    ComponentSection=${ComponentSection}
                    progress=${progress}
                    setProgress=${setProgress}
                    isLoading=${isLoading}
                    setIsLoading=${setIsLoading}
                />`;

            default:
                return html`<${ButtonsShowcase} ComponentSection=${ComponentSection} />`;
        }
    };

    return html`
        <div class="min-h-screen bg-gray-50">
            <!-- Top Navigation Bar -->
            <nav class="bg-white shadow-sm border-b border-gray-200">
                <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div class="flex justify-between items-center h-16">
                        <div class="flex items-center space-x-8">
                            <h1 class="text-xl font-bold text-gray-900">Cringeact Showcase</h1>
                            <div class="flex space-x-4">
                                <a href="/" class="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium">
                                    Home
                                </a>
                                <a href="/dashboard" class="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium">
                                    Dashboard
                                </a>
                                <a href="/docs" class="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium">
                                    Docs
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            <!-- Main Content -->
            <div class="py-12">
                <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div class="mb-8">
                        <h2 class="text-3xl font-bold text-gray-900 mb-4">Component Showcase</h2>
                        <p class="text-gray-600 max-w-3xl">
                            Interactive showcase of UI components built with Cringeact and Tailwind CSS.
                            Each component includes live examples and code snippets to help you understand implementation patterns.
                        </p>
                    </div>

                    <!-- Tab Navigation using Tabs component -->
                    <div class="mb-8">
                        <div class="border-b border-gray-200">
                            <nav class="-mb-px flex space-x-8 overflow-x-auto">
                                ${tabs.map(tab => html`
                                    <button
                                        key=${tab.id}
                                        onclick=${() => handleTabChange(tab.id)}
                                        class="${activeTab === tab.id
                                            ? 'border-blue-500 text-blue-600'
                                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                        } flex items-center space-x-2 whitespace-nowrap border-b-2 py-4 px-1 text-sm font-medium transition-colors"
                                    >
                                        <span class="text-lg">${tab.icon}</span>
                                        <span>${tab.label}</span>
                                    </button>
                                `)}
                            </nav>
                        </div>
                    </div>

                    <!-- Tab Content with smooth transitions -->
                    <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-8 transition-opacity duration-200">
                        ${renderTabContent()}
                    </div>
                </div>
            </div>
        </div>
    `;
});

// Mount the Showcase component
const root = document.getElementById('root');
if (root) {
    Showcase.mount(root);
}

export { Showcase };

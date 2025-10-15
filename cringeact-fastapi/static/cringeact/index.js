/**
 * Cringeact.js - Main Export File
 *
 * Barrel export for all Cringeact components.
 * Import everything you need from this single file.
 *
 * @example
 * import { Component, Button, Card, Table } from '/cringeact/index.js';
 *
 * @example
 * import * as Cringeact from '/cringeact/index.js';
 * const btn = new Cringeact.Button($el, { label: 'Click' });
 */

// Core
export { Component, Form } from './core.js';

// Forms
export { Button, Input, TextArea, Select, Checkbox } from './components/forms.js';

// Layout
export { Card, Container, Grid, Stack } from './components/layout.js';

// Data
export { StatCard, Table, List, Badge } from './components/data.js';

// Navigation
export { Navigation, Tabs, Breadcrumb } from './components/navigation.js';

// Code
export {
  CodeBlock,
  CodeWithOutput,
  CommandWithOutput,
  EndpointBlock
} from './components/code.js';

// Charts
export { LineChart, PieChart, BarChart } from './components/charts.js';

// Feedback
export { Alert, Toast, Modal, Spinner } from './components/feedback.js';

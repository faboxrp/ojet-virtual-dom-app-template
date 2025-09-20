/**
 * Centralized route configuration for the application
 */
import { h } from "preact";

export interface RouteConfig {
  path: string;
  label: string;
  iconClass: string;
  component: () => Promise<{ default: any }>;
  redirect?: string;
}

const createRoute = (
  path: string,
  label: string,
  iconClass: string,
  componentName?: string
): RouteConfig => ({
  path,
  label,
  iconClass,
  component: () => {
    const name = componentName || `${path.charAt(0).toUpperCase() + path.slice(1)}Page`;
    return import(`../components/Pages/${name}`)
      .catch(() => ({
        default: () => h('div', null, `${label} (not implemented yet)`)
      }));
  }
});

// Define all route configurations here
// Example: createRoute('path', 'Label', 'icon-class', 'ComponentName')
// If ComponentName is omitted, it defaults to capitalized path + 'Page'
export const routeConfigs: RouteConfig[] = [
  createRoute('demo', 'Demo', 'oj-ux-ico-activities'),
  createRoute('dashboard', 'Dashboard', 'oj-ux-ico-bar-chart', 'DashboardPage'),
  createRoute('incidents', 'Incidents', 'oj-ux-ico-fire', 'IncidentsPage'),
  createRoute('customers', 'Customers', 'oj-ux-ico-contact-group', 'CustomersPage'),
  createRoute('about', 'About', 'oj-ux-ico-information-s', 'AboutPage'),

];

// Helper to generate CoreRouter routes
export const getCoreRouterRoutes = () => [
  { path: '', redirect: 'dashboard' },
  ...routeConfigs.map(config => ({
    path: config.path,
    detail: {
      label: config.label,
      iconClass: config.iconClass
    }
  }))
];

// Helper for navigation data
export const getNavigationData = () => routeConfigs.map(config => ({
  itemKey: config.path,
  label: config.label,
  icon: { type: 'class' as const, class: config.iconClass }
}));
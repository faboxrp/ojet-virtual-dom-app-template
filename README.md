# Oracle JET 19.0.0 Virtual DOM Application Template

A modern web application built with Oracle JavaScript Extension Toolkit (JET) 19.0.0 using Virtual DOM architecture with TypeScript and Preact.

## 🚀 Features

- **Oracle JET 19.0.0** - Latest version of Oracle's enterprise JavaScript framework
- **Virtual DOM Architecture** - Modern VDOM implementation for better performance
- **TypeScript Support** - Full TypeScript integration for type-safe development
- **Responsive Design** - Mobile-first responsive layout with Oracle's Redwood theme
- **Routing System** - Client-side routing for single-page application navigation
- **Component-Based Architecture** - Modular components with reusable functionality

## 📋 Prerequisites

- **Node.js** >= 18.0.0
- **npm** (comes with Node.js)

## 🛠️ Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ojet-virtual-dom-app-template
```

2. Install dependencies:
```bash
npm install
```

## 🚀 Development

### Start Development Server
```bash
ojet serve
```
or
```bash
npm run serve
```
This will start the Oracle JET development server with live reload capabilities.

### Build for Production
```bash
ojet build
```
or
```bash
npm run build
```
Creates an optimized production build in the `web` directory.

## 📁 Project Structure

```
ojet-virtual-dom-app-template/
├── src/                          # Source code
│   ├── components/               # Reusable components
│   │   ├── Pages/                # Page components
│   │   │   ├── AboutPage.tsx
│   │   │   ├── CustomersPage.tsx
│   │   │   ├── DashboardPage.tsx
│   │   │   ├── DemoPage.tsx
│   │   │   └── IncidentsPage.tsx
│   │   ├── Demo/                # Demo components
│   │   ├── app.tsx              # Main application component
│   │   ├── header.tsx           # Navigation header
│   │   └── footer.tsx           # Application footer
│   ├── routing/                 # Routing configuration
│   │   ├── index.ts
│   │   └── routes.ts
│   └── index.ts                 # Application entry point
├── web/                         # Generated build output
├── staged-themes/               # Theme files
├── scripts/                     # Build and utility scripts
├── oraclejetconfig.json         # Oracle JET configuration
├── tsconfig.json                # TypeScript configuration
└── package.json                 # Project dependencies
```

## 🎯 Available Pages

- **Demo** - Feature demonstrations
- **Dashboard** - Main dashboard with overview
- **Incidents** - Incident management interface
- **Customers** - Customer data management
- **About** - Application information

## 🔧 Configuration

### Oracle JET Configuration
The `oraclejetconfig.json` file contains:
- **Architecture**: Virtual DOM (VDOM)
- **Default Theme**: Redwood
- **TypeScript**: Enabled with version 5.8.3
- **Source Maps**: Disabled for production builds

### TypeScript Configuration
TypeScript is configured in `tsconfig.json` with strict type checking and modern ES features.

## 🎨 Styling

- **Oracle Redwood Theme** - Modern, responsive design system
- **Sass Support** - Version 1.80.5 for advanced styling capabilities
- **Icon Fonts** - Oracle UX icon font integration

## 🧪 Testing

The project is configured to support both Jest and Mocha testing frameworks:

### Jest Testing
```bash
# Jest configuration is available for modern testing
npm test
```

### Mocha Testing
```bash
# Karma + Mocha setup for traditional testing
npm run test:mocha
```

## 🌐 Browser Support

- Chrome (default)
- Firefox
- Safari
- Edge

## 📚 Oracle JET Resources

- [Oracle JET Documentation](https://docs.oracle.com/en/middleware/developer-tools/jet/)
- [Oracle JET Cookbook](https://www.oracle.com/webfolder/technetwork/jet/jetCookbook.html)
- [Oracle JET Community](https://community.oracle.com/tech/developers/categories/oracle-jet)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under The Universal Permissive License (UPL), Version 1.0 - see the Oracle license headers in the source files for details.

## 🔍 Architecture Details

This application uses Oracle JET's Virtual DOM architecture, which provides:

- **Better Performance** - Efficient DOM updates through virtual DOM diffing
- **Component Lifecycle** - Proper component mounting, updating, and unmounting
- **State Management** - Reactive state updates with automatic re-rendering
- **TypeScript Integration** - Full type safety across components and data models

## 🚀 Deployment

The application generates a production build in the `web` directory that can be deployed to any static web server or integrated into a Java web application as a WAR file.
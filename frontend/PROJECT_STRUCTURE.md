# Melsoft School Premium Dashboard - Project Structure

## Complete Folder Organization

```
melsoft-school-dashboard/
├── app/                        # Next.js App Router
│   ├── layout.tsx             # Root layout (already exists)
│   ├── page.tsx               # Main dashboard page
│   └── globals.css            # Global styles (already exists)
│
├── src/
│   └── components/            # React Components (JavaScript)
│       ├── Dashboard.jsx      # Main dashboard container
│       ├── Sidebar.jsx        # Left navigation sidebar
│       ├── Header.jsx         # Top header with search
│       ├── StatsCards.jsx     # Statistics cards row
│       ├── FinancialPerformanceChart.jsx  # Income vs Expenses bar chart
│       ├── UserDistributionChart.jsx      # User distribution donut chart
│       └── ClassPerformanceChart.jsx      # Class performance bar chart
│
├── public/                    # Static assets
│   └── (Next.js default files)
│
├── package.json               # Dependencies and scripts
├── next.config.mjs           # Next.js configuration
├── tsconfig.json             # TypeScript configuration
└── PROJECT_STRUCTURE.md      # This file
```

## Component Hierarchy

```
Page (app/page.tsx)
└── ThemeProvider
    └── Dashboard
        ├── Sidebar
        ├── Header
        └── Main Content
            ├── StatsCards
            ├── Row 1
            │   ├── FinancialPerformanceChart
            │   └── UserDistributionChart
            └── Row 2
                └── ClassPerformanceChart
```

## File Descriptions

### Core Files

**app/page.tsx** - Main page component that wraps the dashboard with Material-UI theme provider

**src/components/Dashboard.jsx** - Container component that manages layout and sidebar state

**src/components/Sidebar.jsx** - Left navigation menu with all school modules

**src/components/Header.jsx** - Top header with search bar, notifications, and user profile

### Data Visualization Components

**src/components/StatsCards.jsx** - Three cards showing:
- Monthly Fees Collection ($124,500)
- Monthly Expenses ($45,200)
- Total Learners (1,850)

**src/components/FinancialPerformanceChart.jsx** - Bar chart comparing income vs expenses over 6 months

**src/components/UserDistributionChart.jsx** - Donut chart showing distribution of:
- Parents (1,575)
- Teachers (120)
- Staff (85)
- Admin (45)
- Supervisors (25)

**src/components/ClassPerformanceChart.jsx** - Bar chart displaying average performance across grades 1-6 and forms 1-4

## Key Technologies

- **Next.js 16** - React framework with App Router
- **React 19** - UI library (JavaScript, not TypeScript)
- **Material-UI 7.3** - Component library and styling
- **Recharts 2.15** - Data visualization library
- **Emotion** - CSS-in-JS for Material-UI styling

## Design System

### Colors
- **Primary Blue**: #2563EB (buttons, active states, income)
- **Secondary Orange**: #F97316 (icons, accents)
- **Success Green**: #10B981 (positive indicators)
- **Error Red**: #EF4444 (expenses, warnings)
- **Background**: #F9FAFB (page background)
- **Paper**: #FFFFFF (card backgrounds)
- **Text Primary**: #1F2937
- **Text Secondary**: #6B7280

### Typography
- **Font Family**: Inter, Roboto, Helvetica, Arial
- **Headings**: Font weight 600-700
- **Body**: Font weight 400

### Layout
- **Sidebar Width**: 250px
- **Border Radius**: 12px (cards), 8px (buttons)
- **Spacing**: 24px between major sections
- **Card Elevation**: 0 (flat design with borders)

## Code Conventions

All code follows these standards:

1. **Naming Conventions**
   - camelCase: variables, functions, methods
   - PascalCase: components, classes
   - UPPER_SNAKE_CASE: constants

2. **Formatting**
   - 4-space indentation
   - One statement per line
   - Curly braces on new lines
   - Meaningful inline comments

3. **Component Structure**
   - Functional components only
   - React hooks for state management
   - Props destructuring in parameters

## Running the Project

1. **Development Mode**
   ```bash
   npm run dev
   ```
   Opens at http://localhost:3000

2. **Build for Production**
   ```bash
   npm run build
   npm start
   ```

3. **Linting**
   ```bash
   npm run lint
   ```

## Data Sources

All components use dummy data defined within each file:

- **Stats Cards**: Hardcoded financial and enrollment data
- **Financial Chart**: 6 months of income/expense data
- **User Distribution**: Breakdown of 1,850 total users
- **Class Performance**: Performance scores for 10 grade levels

To connect real data, replace the dummy data constants in each component with API calls or database queries.

## Dependencies Already Installed

The following packages are already in package.json:
- @mui/material: 7.3.6
- @mui/icons-material: 7.3.6
- recharts: 2.15.4
- react: 19.2.0
- next: 16.0.10

No additional installation needed! Just run \`npm run dev\` to start.
```

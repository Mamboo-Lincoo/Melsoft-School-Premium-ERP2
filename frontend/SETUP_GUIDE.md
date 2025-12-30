# Melsoft School Dashboard - Setup Guide

This guide will walk you through setting up and running the Melsoft School Dashboard application.

## Table of Contents

1. [System Requirements](#system-requirements)
2. [Installation Steps](#installation-steps)
3. [Project Structure](#project-structure)
4. [Running the Application](#running-the-application)
5. [Understanding the Code](#understanding-the-code)
6. [Troubleshooting](#troubleshooting)

## System Requirements

Before you begin, ensure you have the following installed:

- **Node.js**: Version 18.0 or higher
  - Download from: https://nodejs.org/
  - Verify installation: `node --version`

- **Package Manager** (choose one):
  - **npm** (comes with Node.js): `npm --version`
  - **yarn**: `yarn --version`
  - **pnpm**: `pnpm --version`

- **Text Editor/IDE** (recommended):
  - Visual Studio Code
  - WebStorm
  - Sublime Text

## Installation Steps

### Step 1: Get the Project Files

If you received the project as a ZIP file:
```bash
# Extract the ZIP file to your desired location
# Navigate to the extracted folder
cd school-dashboard
```

If you're cloning from a repository:
```bash
git clone [repository-url]
cd school-dashboard
```

### Step 2: Install Dependencies

Open your terminal in the project root directory and run:

**Using npm:**
```bash
npm install
```

**Using yarn:**
```bash
yarn install
```

**Using pnpm:**
```bash
pnpm install
```

This will install all required packages:
- React and React DOM
- Next.js framework
- Material-UI components
- Recharts for data visualization
- Other dependencies

**Installation time:** 2-5 minutes depending on your internet connection.

### Step 3: Verify Installation

Check if all dependencies were installed correctly:

```bash
# Using npm
npm list --depth=0

# Using yarn
yarn list --depth=0

# Using pnpm
pnpm list --depth=0
```

You should see all the main dependencies listed.

## Project Structure

After installation, your project structure will look like this:

```
school-dashboard/
│
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout with metadata and fonts
│   ├── page.tsx                 # Main entry point (imports Dashboard)
│   └── globals.css              # Global CSS styles
│
├── src/                          # Source code
│   └── components/              # React components (JavaScript)
│       ├── Dashboard.jsx        # Main dashboard container
│       ├── Sidebar.jsx          # Navigation sidebar
│       ├── Header.jsx           # Top header bar
│       ├── StatsCards.jsx       # Statistics cards
│       ├── FinancialPerformanceChart.jsx
│       ├── UserDistributionChart.jsx
│       └── ClassPerformanceChart.jsx
│
├── public/                       # Static files
│   ├── index.html
│   └── [images]
│
├── node_modules/                 # Installed dependencies (auto-generated)
│
├── package.json                 # Project configuration and dependencies
├── package-lock.json            # Dependency lock file (auto-generated)
├── tsconfig.json                # TypeScript configuration
├── next.config.mjs              # Next.js configuration
├── README.md                    # Project documentation
└── SETUP_GUIDE.md              # This file
```

## Running the Application

### Development Mode

Start the development server:

**Using npm:**
```bash
npm run dev
```

**Using yarn:**
```bash
yarn dev
```

**Using pnpm:**
```bash
pnpm dev
```

You should see output similar to:
```
   ▲ Next.js 16.0.1
   - Local:        http://localhost:3000
   - Network:      http://192.168.1.x:3000

 ✓ Ready in 2.5s
```

### Accessing the Application

1. Open your web browser
2. Navigate to: `http://localhost:3000`
3. The dashboard should load and display:
   - Sidebar navigation on the left
   - Header with search bar at the top
   - Statistics cards
   - Financial performance chart
   - User distribution donut chart
   - Class performance bar chart

### Production Build

To create an optimized production build:

```bash
# Build the application
npm run build

# Start the production server
npm start
```

## Understanding the Code

### Entry Point: app/page.tsx

This is the main entry point that:
1. Sets up Material-UI theme
2. Provides global CSS reset with CssBaseline
3. Imports and renders the Dashboard component

```tsx
"use client"

import Dashboard from "@/src/components/Dashboard"
import { ThemeProvider, createTheme } from "@mui/material/styles"
// ... imports

export default function Page() {
    return (
        <ThemeProvider theme={THEME}>
            <CssBaseline />
            <Dashboard />
        </ThemeProvider>
    )
}
```

### Component Hierarchy

```
Page (app/page.tsx)
└── Dashboard (src/components/Dashboard.jsx)
    ├── Sidebar (src/components/Sidebar.jsx)
    ├── Header (src/components/Header.jsx)
    └── Main Content
        ├── StatsCards (src/components/StatsCards.jsx)
        ├── FinancialPerformanceChart (src/components/FinancialPerformanceChart.jsx)
        ├── UserDistributionChart (src/components/UserDistributionChart.jsx)
        └── ClassPerformanceChart (src/components/ClassPerformanceChart.jsx)
```

### Key Files Explained

#### 1. Dashboard.jsx
- Container for all components
- Manages sidebar open/close state
- Handles responsive layout

#### 2. Sidebar.jsx
- Navigation menu
- School branding at top
- Menu items with icons

#### 3. Header.jsx
- Search bar
- Action icons (calendar, list)
- User profile with notification badge

#### 4. StatsCards.jsx
- Three metric cards
- Shows fees collection, expenses, and learner count
- Includes trend indicators

#### 5. FinancialPerformanceChart.jsx
- Bar chart for income vs expenses
- Uses Recharts library
- Displays 6 months of data

#### 6. UserDistributionChart.jsx
- Donut chart for user types
- Custom legend with counts
- Five user categories

#### 7. ClassPerformanceChart.jsx
- Bar chart for grade performance
- Term selector dropdown
- Shows 10 grade/form levels

## Troubleshooting

### Problem: Port 3000 is already in use

**Solution:**
```bash
# Option 1: Kill the process using port 3000
# On Windows:
netstat -ano | findstr :3000
taskkill /PID [PID_NUMBER] /F

# On Mac/Linux:
lsof -ti:3000 | xargs kill -9

# Option 2: Use a different port
npm run dev -- -p 3001
```

### Problem: Module not found errors

**Solution:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules
rm package-lock.json
npm install
```

### Problem: @/src/components path not working

**Solution:**
Check `tsconfig.json` has correct path mapping:
```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

### Problem: Charts not displaying

**Solution:**
1. Check browser console for errors
2. Ensure Recharts is installed: `npm list recharts`
3. Clear browser cache and reload

### Problem: Styles not applying

**Solution:**
1. Ensure Material-UI is properly installed
2. Check that ThemeProvider wraps the app
3. Clear Next.js cache: `rm -rf .next`

### Problem: "use client" errors

**Solution:**
- This is a Next.js 13+ directive for client components
- All components using hooks or browser APIs need "use client"
- It's already added to necessary files

## Development Tips

### Hot Reload
- Changes to files automatically reload the browser
- If hot reload stops working, restart the dev server

### Console Logging
- Use `console.log()` to debug
- Open browser DevTools (F12) to see logs

### Component Editing
- Edit files in `src/components/`
- Changes appear immediately in the browser

### Adding New Features
1. Create new component in `src/components/`
2. Import in Dashboard.jsx
3. Add to the layout

### Customizing Data
- Each component has dummy data constants
- Replace with your actual data or API calls
- Example in StatsCards.jsx:
  ```javascript
  const STATS_DATA = [
      { title: "...", value: "...", ... }
  ]
  ```

## Next Steps

After successful setup:

1. **Explore the UI**: Click through all navigation items
2. **Review the Code**: Read component files to understand structure
3. **Modify Data**: Update dummy data with your own values
4. **Customize Styling**: Change colors in the theme
5. **Add Features**: Implement new charts or components
6. **Connect Backend**: Integrate with your API or database

## Getting Help

If you encounter issues:

1. Check error messages in the terminal
2. Check browser console (F12)
3. Review this guide thoroughly
4. Consult Next.js docs: https://nextjs.org/docs
5. Consult Material-UI docs: https://mui.com/
6. Consult Recharts docs: https://recharts.org/

## Important Notes

- **Node Version**: Must be 18.0 or higher
- **Browser**: Use modern browsers (Chrome, Firefox, Safari, Edge)
- **File Changes**: All `.jsx` files in `src/components/` are React components
- **Port**: Default is 3000, can be changed with `-p` flag
- **Build Time**: First build takes longer, subsequent builds are faster

---

Happy Coding! 🚀

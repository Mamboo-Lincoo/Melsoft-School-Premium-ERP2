# Melsoft School Dashboard - Development Guide

This guide explains the development workflow, coding standards, and best practices for the Melsoft School Dashboard project.

## Table of Contents

1. [Development Environment](#development-environment)
2. [Coding Standards](#coding-standards)
3. [Component Architecture](#component-architecture)
4. [Adding New Features](#adding-new-features)
5. [Working with Data](#working-with-data)
6. [Styling Guidelines](#styling-guidelines)
7. [Testing](#testing)
8. [Deployment](#deployment)

## Development Environment

### Recommended Tools

- **IDE**: Visual Studio Code with extensions:
  - ES7+ React/Redux/React-Native snippets
  - ESLint
  - Prettier - Code formatter
  - Material-UI Snippets

- **Browser**: Chrome with React Developer Tools extension

- **Terminal**: Built-in VS Code terminal or iTerm2/Windows Terminal

### Development Workflow

1. Start development server: `npm run dev`
2. Make changes to components in `src/components/`
3. View changes in browser at `http://localhost:3000`
4. Check console for errors
5. Test responsive design using browser DevTools

## Coding Standards

This project follows strict coding conventions for consistency and readability.

### Naming Conventions

#### 1. camelCase for Variables and Functions

```javascript
// ✓ Correct
const studentCount = 1850
const monthlyRevenue = 124500
function calculateTotal() { }
function handleButtonClick() { }

// ✗ Incorrect
const StudentCount = 1850
const monthly_revenue = 124500
function CalculateTotal() { }
function handle_button_click() { }
```

#### 2. PascalCase for Components and Classes

```javascript
// ✓ Correct
function Dashboard() { }
function StatsCards() { }
class DataManager { }

// ✗ Incorrect
function dashboard() { }
function stats_cards() { }
class dataManager { }
```

#### 3. UPPER_SNAKE_CASE for Constants

```javascript
// ✓ Correct
const DRAWER_WIDTH = 250
const MAX_STUDENTS = 2000
const API_BASE_URL = "https://api.example.com"

// ✗ Incorrect
const drawerWidth = 250
const maxStudents = 2000
const apiBaseUrl = "https://api.example.com"
```

### Code Formatting

#### 1. Indentation: 4 Spaces

```javascript
// ✓ Correct
function example()
{
    if (condition)
    {
        doSomething()
    }
}

// ✗ Incorrect (2 spaces)
function example()
{
  if (condition)
  {
    doSomething()
  }
}
```

#### 2. Curly Braces on New Line

```javascript
// ✓ Correct
function example()
{
    if (condition)
    {
        doSomething()
    }
}

// ✗ Incorrect
function example() {
    if (condition) {
        doSomething()
    }
}
```

#### 3. One Statement Per Line

```javascript
// ✓ Correct
const name = "John"
const age = 25
setName(name)
setAge(age)

// ✗ Incorrect
const name = "John"; const age = 25
setName(name); setAge(age)
```

### Comments

Add meaningful comments to explain complex logic:

```javascript
// Calculate the percentage change from last month
const percentageChange = ((currentMonth - lastMonth) / lastMonth) * 100

// Filter only active students enrolled this semester
const activeStudents = students.filter(student => student.status === "active")

// Toggle sidebar visibility state
const handleSidebarToggle = () =>
{
    setSidebarOpen(!sidebarOpen)
}
```

## Component Architecture

### Component Structure

Each component follows this structure:

```javascript
"use client"  // For Next.js 13+ if using hooks

// 1. Import statements
import { useState } from "react"
import Box from "@mui/material/Box"
import OtherComponent from "./OtherComponent"

// 2. Constants (UPPER_SNAKE_CASE)
const DRAWER_WIDTH = 250
const MAX_ITEMS = 100

// 3. Component definition (PascalCase)
function ComponentName()
{
    // 4. State declarations (camelCase)
    const [dataItems, setDataItems] = useState([])
    
    // 5. Event handlers (camelCase)
    const handleItemClick = () =>
    {
        // Implementation
    }
    
    // 6. Render logic
    return (
        <Box>
            {/* JSX content */}
        </Box>
    )
}

// 7. Export
export default ComponentName
```

### File Organization

```
src/
└── components/
    ├── Dashboard.jsx              # Container component
    ├── Sidebar.jsx                # Feature component
    ├── Header.jsx                 # Feature component
    └── StatsCards.jsx            # Presentational component
```

### Component Types

#### 1. Container Components
- Manage state and data
- Handle business logic
- Pass data to child components
- Example: Dashboard.jsx

#### 2. Feature Components
- Implement specific features
- May have local state
- Example: Sidebar.jsx, Header.jsx

#### 3. Presentational Components
- Display data received via props
- Minimal logic
- Example: StatsCards.jsx

## Adding New Features

### Step 1: Plan the Feature

1. Determine what data is needed
2. Decide which component should manage the state
3. Plan the UI layout

### Step 2: Create the Component

```bash
# Create new component file
touch src/components/NewFeature.jsx
```

### Step 3: Implement the Component

```javascript
"use client"

import Box from "@mui/material/Box"
import Card from "@mui/material/Card"
import Typography from "@mui/material/Typography"

// Component constants
const DEFAULT_VALUE = 100

function NewFeature()
{
    // Component state
    const [value, setValue] = useState(DEFAULT_VALUE)
    
    // Event handlers
    const handleChange = (newValue) =>
    {
        setValue(newValue)
    }
    
    return (
        <Card sx={{ p: 3 }}>
            <Typography variant="h6">New Feature</Typography>
            <Typography>{value}</Typography>
        </Card>
    )
}

export default NewFeature
```

### Step 4: Add to Dashboard

```javascript
// In Dashboard.jsx
import NewFeature from "./NewFeature"

function Dashboard()
{
    return (
        <Box>
            <NewFeature />
        </Box>
    )
}
```

## Working with Data

### Dummy Data Structure

All components use dummy data constants:

```javascript
// Example from StatsCards.jsx
const STATS_DATA = [
    {
        title: "Monthly Fees Collection",
        value: "$124,500",
        change: "+12%",
        changeText: "vs last month",
        subtitle: "Operational costs",
        icon: "dollar",
        color: "#2563EB",
    },
    // ... more items
]
```

### Replacing with Real Data

#### Option 1: API Integration

```javascript
"use client"

import { useState, useEffect } from "react"

function StatsCards()
{
    const [statsData, setStatsData] = useState([])
    
    // Fetch data on component mount
    useEffect(() =>
    {
        const fetchData = async () =>
        {
            try
            {
                const response = await fetch("/api/stats")
                const data = await response.json()
                setStatsData(data)
            }
            catch (error)
            {
                console.error("Error fetching stats:", error)
            }
        }
        
        fetchData()
    }, [])
    
    return (
        // ... render with statsData
    )
}
```

#### Option 2: Context API for Global State

```javascript
// Create context
const DataContext = createContext()

// Provider in app/page.tsx
function Page()
{
    const [globalData, setGlobalData] = useState({})
    
    return (
        <DataContext.Provider value={{ globalData, setGlobalData }}>
            <Dashboard />
        </DataContext.Provider>
    )
}

// Use in components
function StatsCards()
{
    const { globalData } = useContext(DataContext)
}
```

## Styling Guidelines

### Material-UI Theme

Primary theme defined in `app/page.tsx`:

```javascript
const THEME = createTheme({
    palette: {
        primary: { main: "#2563EB" },    // Blue
        secondary: { main: "#F97316" },  // Orange
        success: { main: "#10B981" },    // Green
        error: { main: "#EF4444" },      // Red
    },
    typography: {
        fontFamily: '"Inter", "Roboto", sans-serif',
    },
    shape: {
        borderRadius: 12,
    },
})
```

### Using sx Prop

```javascript
<Box
    sx={{
        p: 3,                    // padding: 24px
        mb: 2,                   // marginBottom: 16px
        backgroundColor: "#FFF", // white background
        borderRadius: 2,         // 16px border radius
        boxShadow: 1,           // elevation shadow
    }}
>
    Content
</Box>
```

### Responsive Design

```javascript
<Box
    sx={{
        // Mobile: column, Desktop: row
        flexDirection: { xs: "column", lg: "row" },
        
        // Mobile: 2 columns, Desktop: 4 columns
        gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" },
        
        // Mobile: padding 2, Desktop: padding 4
        p: { xs: 2, md: 4 },
    }}
>
</Box>
```

Breakpoints:
- `xs`: 0px+ (mobile)
- `sm`: 600px+ (tablet)
- `md`: 900px+ (small desktop)
- `lg`: 1200px+ (desktop)
- `xl`: 1536px+ (large desktop)

## Testing

### Manual Testing Checklist

- [ ] All components render without errors
- [ ] Sidebar navigation items are clickable
- [ ] Search bar accepts input
- [ ] User profile dropdown works
- [ ] Charts display data correctly
- [ ] Responsive design works on mobile/tablet/desktop
- [ ] No console errors or warnings

### Browser Testing

Test in:
- Chrome/Chromium
- Firefox
- Safari (Mac)
- Edge (Windows)

### Responsive Testing

1. Open browser DevTools (F12)
2. Click device toolbar icon
3. Test on:
   - iPhone SE (375px)
   - iPad (768px)
   - Desktop (1920px)

## Deployment

### Build for Production

```bash
# Create optimized build
npm run build

# Test production build locally
npm start
```

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build and deploy
npm run build
netlify deploy --prod --dir=out
```

### Environment Variables

Create `.env.local` for local development:

```
NEXT_PUBLIC_API_URL=https://api.example.com
NEXT_PUBLIC_APP_NAME=Melsoft School
```

Access in code:
```javascript
const API_URL = process.env.NEXT_PUBLIC_API_URL
```

## Best Practices

1. **Keep components small**: Each component should do one thing well
2. **Use meaningful names**: Variables and functions should be self-explanatory
3. **Comment complex logic**: Explain the "why", not the "what"
4. **Follow the style guide**: Maintain consistency across the codebase
5. **Test responsiveness**: Always check mobile and desktop views
6. **Handle errors**: Add try-catch blocks for API calls
7. **Optimize performance**: Use React.memo for expensive components
8. **Keep dependencies updated**: Regularly update packages

## Common Pitfalls to Avoid

1. **Don't mix naming conventions**: Stick to camelCase/PascalCase/UPPER_SNAKE_CASE
2. **Don't skip "use client"**: Required for components using hooks
3. **Don't hardcode values**: Use constants for reusable values
4. **Don't ignore warnings**: Fix warnings in the console
5. **Don't forget responsive design**: Test on different screen sizes
6. **Don't commit node_modules**: It's in .gitignore for a reason
7. **Don't use inline styles**: Use sx prop or styled components

---

Happy Developing! 🎉

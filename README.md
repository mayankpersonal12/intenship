# Sales Dashboard

A Next.js 15 application built using Atomic Design principles to display sales data visualizations for the years 2022-2024.

## Features

- **Multiple Chart Types**: Toggle between Bar, Line, and Area charts
- **Data Filtering**: Apply minimum sales threshold to filter data points
- **Sales Summary**: View key metrics including total sales, averages, and top performers
- **Responsive Design**: Charts adapt to different screen sizes
- **Mock Data**: Simulated sales data for demonstration purposes
- **Atomic Design**: Modular component architecture
- **Interactive Tooltips**: Hover over chart buttons for descriptions

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Architecture**: Atomic Design

## Project Structure

```
src/
├── app/                  # Next.js App Router
│   ├── dashboard/        # Dashboard route (/dashboard)
│   └── layout.tsx        # Root layout
├── components/           # Atomic Design components
│   ├── atoms/            # Basic UI elements
│   │   ├── Button.tsx    # Reusable button component
│   │   ├── Input.tsx     # Input field component
│   │   ├── Label.tsx     # Label component
│   │   ├── Badge.tsx     # Status indicator component
│   │   └── Tooltip.tsx   # Hover tooltip component
│   ├── molecules/        # Composite components
│   │   ├── ChartToggle.tsx    # Chart type selector
│   │   └── ThresholdFilter.tsx # Sales threshold input
│   ├── organisms/        # Complex components
│   │   ├── SalesChart.tsx     # Main chart component
│   │   └── SalesSummary.tsx   # Summary statistics component
│   └── templates/        # Page layouts
│       └── DashboardLayout.tsx # Dashboard page template
├── hooks/                # Custom React hooks
│   └── useSalesData.ts   # Data fetching and state management
├── lib/                  # Utility functions
│   └── mockData.ts       # Mock data generation
└── types/                # TypeScript type definitions
    └── index.ts          # Shared interfaces
```

## Architectural Decisions

### Atomic Design

This project follows Atomic Design principles, organizing components into hierarchical levels:

- **Atoms**: Basic, reusable UI elements (Button, Input, Label, Badge, Tooltip)
- **Molecules**: Combinations of atoms (ChartToggle, ThresholdFilter)
- **Organisms**: Complex components with business logic (SalesChart, SalesSummary)
- **Templates**: Page-level layouts (DashboardLayout)

### Data Management

- Custom hook `useSalesData` manages chart data and state
- Mock data generation simulates real API responses
- Structure prepared for future API integration

### Chart Implementation

- Uses Recharts for high-quality, responsive visualizations
- Supports multiple chart types with shared data structure
- Responsive containers ensure mobile compatibility

## Setup Instructions

1. **Clone the repository**:
   ```bash
   git clone https://github.com/mayankpersonal12/intenship.git
   cd sales-dashboard
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to [http://localhost:3000/dashboard](http://localhost:3000/dashboard)

## Component Breakdown

### Atoms

- **Button**: Styled button with primary/secondary variants
- **Input**: Controlled input field with change handler
- **Label**: Form label with consistent styling
- **Badge**: Status indicator with different variants and sizes
- **Tooltip**: Hover tooltip component for additional information

### Molecules

- **ChartToggle**: Buttons to switch between chart types with tooltips
- **ThresholdFilter**: Input to set minimum sales threshold

### Organisms

- **SalesChart**: Main visualization component using Recharts
  - Supports Bar, Line, and Area charts
  - Filters data based on threshold
  - Responsive design
- **SalesSummary**: Summary statistics component with key metrics
  - Total sales, average sales, filtered totals
  - Uses Badge components for status indicators

### Templates

- **DashboardLayout**: Page wrapper with header and content area

## Data Structure

```typescript
interface SalesRecord {
  year: number;
  month: string;
  sales: number;
  id?: string;
}

interface ChartData {
  name: string;
  value: number;
  year?: number;
  isAboveThreshold?: boolean;
}

interface SalesSummary {
  totalSales: number;
  averageSales: number;
  growthRate: number;
  topMonth: string;
}

type ChartType = 'bar' | 'line' | 'area';
```

## Future Enhancements

- Real API integration
- Additional chart types
- Data export functionality
- User authentication
- Advanced filtering options

## Deployment

The application can be deployed to Vercel, Netlify, or any platform supporting Next.js:

```bash
npm run build
npm start
```

For Vercel deployment, connect your repository and deploy automatically.

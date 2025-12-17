year: number;
  month: string;
  sales: number;
}

export interface ChartData {
  name: string;
  value: number;
  year?: number;
}

export type ChartType = 'bar' | 'line' | 'area';
=======
export interface SalesRecord {
  year: number;
  month: string;
  sales: number;
  id?: string;
}

export interface ChartData {
  name: string;
  value: number;
  year?: number;
  isAboveThreshold?: boolean;
}

export interface SalesSummary {
  totalSales: number;
  averageSales: number;
  growthRate: number;
  topMonth: string;
}

export interface FilterOptions {
  years: number[];
  threshold: number;
  chartType: ChartType;
}

export type ChartType = 'bar' | 'line' | 'area';

export type BadgeVariant = 'default' | 'success' | 'warning' | 'error';

export type BadgeSize = 'sm' | 'md' | 'lg';

export type TooltipPosition = 'top' | 'bottom' | 'left' | 'right';

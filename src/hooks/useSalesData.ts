'use client';

import { useState, useMemo } from 'react';
import { ChartType } from '@/types';
import { generateMockSalesData, getChartData } from '@/lib/mockData';

export const useSalesData = () => {
  const [chartType, setChartType] = useState<ChartType>('bar');
  const [threshold, setThreshold] = useState<number>(0);

  // Generate mock data once
  const salesData = useMemo(() => generateMockSalesData(), []);

  // Compute chart data based on salesData, chartType, and threshold
  const chartData = useMemo(() => {
    const data = getChartData(salesData, chartType);
    return threshold > 0 ? data.filter(item => item.value >= threshold) : data;
  }, [salesData, chartType, threshold]);

  return {
    salesData,
    chartData,
    chartType,
    setChartType,
    threshold,
    setThreshold
  };
};

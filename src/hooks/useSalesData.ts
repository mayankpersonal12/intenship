import { useState, useEffect } from 'react';
import { SalesRecord, ChartData, ChartType } from '@/types';
import { generateMockSalesData, getChartData } from '@/lib/mockData';

export const useSalesData = () => {
  const [salesData, setSalesData] = useState<SalesRecord[]>([]);
  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [chartType, setChartType] = useState<ChartType>('bar');
  const [threshold, setThreshold] = useState<number>(0);

  useEffect(() => {
    // Simulate API call
    const data = generateMockSalesData();
    setSalesData(data);
  }, []);

  useEffect(() => {
    if (salesData.length > 0) {
      const data = getChartData(salesData, chartType);
      setChartData(data);
    }
  }, [salesData, chartType]);

  return {
    chartData,
    chartType,
    setChartType,
    threshold,
    setThreshold
  };
};

import { SalesRecord } from '@/types';

export const generateMockSalesData = (): SalesRecord[] => {
  const years = [2022, 2023, 2024];
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const data: SalesRecord[] = [];

  years.forEach(year => {
    months.forEach(month => {
      data.push({
        year,
        month,
        sales: Math.floor(Math.random() * 40000) + 10000 // Random sales between 10k and 50k
      });
    });
  });

  return data;
};

export const getChartData = (data: SalesRecord[], chartType: 'bar' | 'line' | 'area') => {
  if (chartType === 'bar') {
    // Aggregate by year
    const yearlyData = data.reduce((acc, record) => {
      if (!acc[record.year]) {
        acc[record.year] = 0;
      }
      acc[record.year] += record.sales;
      return acc;
    }, {} as Record<number, number>);

    return Object.entries(yearlyData).map(([year, sales]) => ({
      name: year,
      value: sales
    }));
  } else {
    // For line and area, show monthly data
    return data.map(record => ({
      name: `${record.month} ${record.year}`,
      value: record.sales,
      year: record.year
    }));
  }
};

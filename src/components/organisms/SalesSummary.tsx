'use client';

import React from 'react';
import { Badge } from '../atoms/Badge';
import { SalesRecord, SalesSummary } from '@/types';

interface SalesSummaryProps {
  data: SalesRecord[];
  threshold: number;
}

export const SalesSummaryComponent: React.FC<SalesSummaryProps> = ({
  data,
  threshold
}) => {
  // Calculate summary statistics
  const totalSales = data.reduce((sum, record) => sum + record.sales, 0);
  const averageSales = totalSales / data.length;
  const filteredData = data.filter(record => record.sales >= threshold);
  const filteredTotal = filteredData.reduce((sum, record) => sum + record.sales, 0);

  // Find top performing month
  const topRecord = data.reduce((max, record) =>
    record.sales > max.sales ? record : max
  );

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <div className="bg-gray-900/50 backdrop-blur-lg border border-gray-700/50 p-4 rounded-xl">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-400">Total Sales</p>
            <p className="text-2xl font-bold text-white">{formatCurrency(totalSales)}</p>
          </div>
          <Badge variant="success" size="sm">All Time</Badge>
        </div>
      </div>

      <div className="bg-gray-900/50 backdrop-blur-lg border border-gray-700/50 p-4 rounded-xl">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-400">Average Sales</p>
            <p className="text-2xl font-bold text-white">{formatCurrency(averageSales)}</p>
          </div>
          <Badge variant="default" size="sm">Monthly</Badge>
        </div>
      </div>

      <div className="bg-gray-900/50 backdrop-blur-lg border border-gray-700/50 p-4 rounded-xl">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-400">Filtered Total</p>
            <p className="text-2xl font-bold text-white">{formatCurrency(filteredTotal)}</p>
          </div>
          <Badge variant="warning" size="sm">{`≥${formatCurrency(threshold)}`}</Badge>
        </div>
      </div>

      <div className="bg-gray-900/50 backdrop-blur-lg border border-gray-700/50 p-4 rounded-xl">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-400">Top Month</p>
            <p className="text-lg font-bold text-white">{topRecord.month}</p>
            <p className="text-sm text-gray-400">{topRecord.year}</p>
          </div>
          <Badge variant="success" size="sm">Record</Badge>
        </div>
      </div>
    </div>
  );
};
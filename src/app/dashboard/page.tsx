'use client';

import React from 'react';
import { SalesChart } from '@/components/organisms/SalesChart';
import { SalesSummaryComponent } from '@/components/organisms/SalesSummary';
import { ChartToggle } from '@/components/molecules/ChartToggle';
import { ThresholdFilter } from '@/components/molecules/ThresholdFilter';
import { DashboardLayout } from '@/components/templates/DashboardLayout';
import { useSalesData } from '@/hooks/useSalesData';

export default function DashboardPage() {
  const { salesData, chartData, chartType, setChartType, threshold, setThreshold } = useSalesData();

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <ChartToggle currentType={chartType} onTypeChange={setChartType} />
          <ThresholdFilter threshold={threshold} onThresholdChange={setThreshold} />
        </div>
        <SalesSummaryComponent data={salesData} threshold={threshold} />
        <div className="bg-gray-900/50 backdrop-blur-lg border border-gray-700/50 p-6 rounded-xl shadow-2xl">
          <h2 className="text-xl font-semibold mb-4 text-white">Sales Data Visualization</h2>
          <SalesChart data={chartData} type={chartType} threshold={threshold} />
        </div>
      </div>
    </DashboardLayout>
  );
}

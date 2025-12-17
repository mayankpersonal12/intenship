'use client';

import React from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { ChartData, ChartType } from '@/types';

interface SalesChartProps {
  data: ChartData[];
  type: ChartType;
  threshold?: number;
}

const SalesChart = ({
  data,
  type,
  threshold = 0
}: SalesChartProps) => {
  const filteredData = data.filter(item => item.value >= threshold);

  // Dark theme colors for better visibility
  const chartColors = {
    bar: '#06b6d4', // cyan-500
    line: '#8b5cf6', // purple-500
    area: '#ec4899', // pink-500
    grid: '#374151', // gray-700
    text: '#d1d5db', // gray-300
  };

  const renderChart = () => {
    switch (type) {
      case 'bar':
        return (
          <BarChart data={filteredData}>
            <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
            <XAxis
              dataKey="name"
              stroke={chartColors.text}
              fontSize={12}
            />
            <YAxis
              stroke={chartColors.text}
              fontSize={12}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1f2937',
                border: '1px solid #374151',
                borderRadius: '8px',
                color: '#f9fafb'
              }}
            />
            <Bar dataKey="value" fill={chartColors.bar} radius={[4, 4, 0, 0]} />
          </BarChart>
        );
      case 'line':
        return (
          <LineChart data={filteredData}>
            <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
            <XAxis
              dataKey="name"
              stroke={chartColors.text}
              fontSize={12}
            />
            <YAxis
              stroke={chartColors.text}
              fontSize={12}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1f2937',
                border: '1px solid #374151',
                borderRadius: '8px',
                color: '#f9fafb'
              }}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke={chartColors.line}
              strokeWidth={3}
              dot={{ fill: chartColors.line, strokeWidth: 2, r: 6 }}
              activeDot={{ r: 8, stroke: chartColors.line, strokeWidth: 2 }}
            />
          </LineChart>
        );
      case 'area':
        return (
          <AreaChart data={filteredData}>
            <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
            <XAxis
              dataKey="name"
              stroke={chartColors.text}
              fontSize={12}
            />
            <YAxis
              stroke={chartColors.text}
              fontSize={12}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1f2937',
                border: '1px solid #374151',
                borderRadius: '8px',
                color: '#f9fafb'
              }}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke={chartColors.area}
              fill={`url(#areaGradient-${type})`}
              strokeWidth={2}
            />
            <defs>
              <linearGradient id={`areaGradient-${type}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={chartColors.area} stopOpacity={0.3}/>
                <stop offset="95%" stopColor={chartColors.area} stopOpacity={0.1}/>
              </linearGradient>
            </defs>
          </AreaChart>
        );
      default:
        return null;
    }
  };

  return (
    <ResponsiveContainer width="100%" height={400}>
      {renderChart()}
    </ResponsiveContainer>
  );
};

export { SalesChart };

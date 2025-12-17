import React from 'react';
import { Label } from '../atoms/Label';
import { Input } from '../atoms/Input';

interface ThresholdFilterProps {
  threshold: number;
  onThresholdChange: (threshold: number) => void;
}

export const ThresholdFilter: React.FC<ThresholdFilterProps> = ({
  threshold,
  onThresholdChange
}) => {
  return (
    <div className="flex flex-col space-y-2">
      <Label htmlFor="threshold">Sales Threshold ($)</Label>
      <Input
        type="number"
        value={threshold}
        onChange={(value: string) => onThresholdChange(Number(value))}
        placeholder="Enter minimum sales threshold"
      />
    </div>
  );
};

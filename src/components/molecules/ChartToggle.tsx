import React from 'react';
import { Button } from '../atoms/Button';
import { ChartType } from '@/types';

interface ChartToggleProps {
  currentType: ChartType;
  onTypeChange: (type: ChartType) => void;
}

export const ChartToggle: React.FC<ChartToggleProps> = ({
  currentType,
  onTypeChange
}) => {
  return (
    <div className="flex space-x-2">
      <Button
        variant={currentType === 'bar' ? 'primary' : 'secondary'}
        onClick={() => onTypeChange('bar')}
      >
        Bar Chart
      </Button>
      <Button
        variant={currentType === 'line' ? 'primary' : 'secondary'}
        onClick={() => onTypeChange('line')}
      >
        Line Chart
      </Button>
      <Button
        variant={currentType === 'area' ? 'primary' : 'secondary'}
        onClick={() => onTypeChange('area')}
      >
        Area Chart
      </Button>
    </div>
  );
};

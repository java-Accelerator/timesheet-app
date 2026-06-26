/** 时长输入 - 直接输入工时小时数 */

import React from 'react';
import { Box, Typography, TextField, Slider } from '@mui/material';

interface DurationInputProps {
  value: number;
  onChange: (hours: number) => void;
}

const DurationInput: React.FC<DurationInputProps> = ({ value, onChange }) => {
  return (
    <Box sx={{ mb: 2 }}>
      <Typography variant="subtitle2" sx={{ mb: 1, color: '#666' }}>
        工作时长
      </Typography>
      <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
        <TextField
          label="小时"
          type="number"
          value={value || ''}
          onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
          InputLabelProps={{ shrink: true }}
          inputProps={{ min: 0, max: 24, step: 0.5 }}
          sx={{ flex: 1 }}
        />
      </Box>
      <Slider
        value={value}
        onChange={(_, newVal) => onChange(newVal as number)}
        min={0}
        max={24}
        step={0.5}
        marks={[
          { value: 0, label: '0' },
          { value: 8, label: '8h' },
          { value: 12, label: '12h' },
          { value: 24, label: '24h' },
        ]}
        valueLabelDisplay="auto"
        sx={{ mt: 1 }}
      />
    </Box>
  );
};

export default DurationInput;

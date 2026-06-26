/** 班次选择器 */

import React from 'react';
import { Box, Typography, ToggleButtonGroup, ToggleButton } from '@mui/material';
import { SHIFT_OPTIONS } from '../../utils/constants';
import type { ShiftKey } from '../../models/types';

interface ShiftSelectorProps {
  value: ShiftKey;
  onChange: (shift: ShiftKey) => void;
}

const ShiftSelector: React.FC<ShiftSelectorProps> = ({ value, onChange }) => {
  return (
    <Box sx={{ mb: 2 }}>
      <Typography variant="subtitle2" sx={{ mb: 1, color: '#666' }}>
        选择班次
      </Typography>
      <ToggleButtonGroup
        value={value}
        exclusive
        onChange={(_, newVal) => {
          if (newVal) onChange(newVal as ShiftKey);
        }}
        sx={{
          width: '100%',
          display: 'flex',
          gap: 1,
          '& .MuiToggleButton-root': {
            flex: 1,
            border: '1px solid #e0e0e0',
            borderRadius: 2,
            py: 1,
            display: 'flex',
            flexDirection: 'column',
            gap: 0.5,
            '&.Mui-selected': {
              borderColor: '#1976d2',
              backgroundColor: '#e3f2fd',
              color: '#1976d2',
            },
          },
        }}
      >
        {SHIFT_OPTIONS.map((shift) => (
          <ToggleButton key={shift.key} value={shift.key}>
            <span style={{ fontSize: '1.5rem' }}>{shift.icon}</span>
            <span style={{ fontSize: '0.8rem', fontWeight: 500 }}>{shift.label}</span>
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
    </Box>
  );
};

export default ShiftSelector;

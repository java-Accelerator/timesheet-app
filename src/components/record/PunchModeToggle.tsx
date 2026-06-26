/** 打卡模式切换 */

import React from 'react';
import { Box, Typography, ToggleButtonGroup, ToggleButton } from '@mui/material';
import { PUNCH_MODE_LABELS } from '../../utils/constants';
import type { PunchMode } from '../../models/types';

interface PunchModeToggleProps {
  value: PunchMode;
  onChange: (mode: PunchMode) => void;
}

const PunchModeToggle: React.FC<PunchModeToggleProps> = ({ value, onChange }) => {
  return (
    <Box sx={{ mb: 2 }}>
      <Typography variant="subtitle2" sx={{ mb: 1, color: '#666' }}>
        打卡方式
      </Typography>
      <ToggleButtonGroup
        value={value}
        exclusive
        onChange={(_, newVal) => {
          if (newVal) onChange(newVal as PunchMode);
        }}
        sx={{
          width: '100%',
          '& .MuiToggleButton-root': {
            flex: 1,
            border: '1px solid #e0e0e0',
            borderRadius: 2,
            py: 1,
            fontWeight: 500,
            '&.Mui-selected': {
              borderColor: '#1976d2',
              backgroundColor: '#e3f2fd',
              color: '#1976d2',
            },
          },
        }}
      >
        <ToggleButton value="timeRange">
          {PUNCH_MODE_LABELS.timeRange}
        </ToggleButton>
        <ToggleButton value="duration">
          {PUNCH_MODE_LABELS.duration}
        </ToggleButton>
      </ToggleButtonGroup>
    </Box>
  );
};

export default PunchModeToggle;

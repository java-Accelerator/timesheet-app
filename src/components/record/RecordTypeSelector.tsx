/** 记录类型选择器 */

import React from 'react';
import { Box, Typography, ToggleButtonGroup, ToggleButton } from '@mui/material';
import { RECORD_TYPE_LABELS } from '../../utils/constants';
import type { RecordType } from '../../models/types';

interface RecordTypeSelectorProps {
  value: RecordType;
  onChange: (type: RecordType) => void;
}

const RecordTypeSelector: React.FC<RecordTypeSelectorProps> = ({ value, onChange }) => {
  const options: { key: RecordType; label: string; color: string }[] = [
    { key: 'regular', label: RECORD_TYPE_LABELS.regular, color: '#1976d2' },
    { key: 'overtime', label: RECORD_TYPE_LABELS.overtime, color: '#e65100' },
    { key: 'weekend', label: RECORD_TYPE_LABELS.weekend, color: '#2e7d32' },
    { key: 'holiday', label: RECORD_TYPE_LABELS.holiday, color: '#c62828' },
    { key: 'dayRate', label: RECORD_TYPE_LABELS.dayRate, color: '#7b1fa2' },
  ];

  return (
    <Box sx={{ mb: 2 }}>
      <Typography variant="subtitle2" sx={{ mb: 1, color: '#666' }}>
        记录类型
      </Typography>
      <ToggleButtonGroup
        value={value}
        exclusive
        onChange={(_, newVal) => {
          if (newVal) onChange(newVal as RecordType);
        }}
        sx={{
          width: '100%',
          display: 'flex',
          gap: 0.5,
          flexWrap: 'wrap',
          '& .MuiToggleButton-root': {
            flex: '1 1 auto',
            minWidth: '60px',
            border: '1px solid #e0e0e0',
            borderRadius: 2,
            py: 0.75,
            px: 1.5,
            fontSize: '0.8rem',
            fontWeight: 500,
          },
        }}
      >
        {options.map((opt) => (
          <ToggleButton
            key={opt.key}
            value={opt.key}
            sx={{
              '&.Mui-selected': {
                borderColor: opt.color,
                backgroundColor: opt.color + '15',
                color: opt.color,
              },
            }}
          >
            {opt.label}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
    </Box>
  );
};

export default RecordTypeSelector;

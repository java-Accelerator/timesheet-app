/** 日结金额输入 */

import React from 'react';
import { Box, Typography, TextField } from '@mui/material';

interface DayRateInputProps {
  value: number;
  onChange: (amount: number) => void;
}

const DayRateInput: React.FC<DayRateInputProps> = ({ value, onChange }) => {
  return (
    <Box sx={{ mb: 2 }}>
      <Typography variant="subtitle2" sx={{ mb: 1, color: '#666' }}>
        日结金额
      </Typography>
      <TextField
        label="金额（元）"
        type="number"
        value={value || ''}
        onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
        InputLabelProps={{ shrink: true }}
        inputProps={{ min: 0, step: 10 }}
        fullWidth
        sx={{ mt: 0 }}
        InputProps={{
          startAdornment: <Typography sx={{ mr: 1, color: '#999' }}>¥</Typography>,
        }}
      />
      <Typography variant="caption" sx={{ mt: 1, color: '#aaa', display: 'block' }}>
        日结类型直接输入当日收入金额，无需计算时薪
      </Typography>
    </Box>
  );
};

export default DayRateInput;

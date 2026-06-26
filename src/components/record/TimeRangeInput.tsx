/** 时段输入 - 开始/结束时间 */

import React from 'react';
import { Box, Typography, TextField } from '@mui/material';

interface TimeRangeInputProps {
  startTime: string;
  endTime: string;
  onStartTimeChange: (time: string) => void;
  onEndTimeChange: (time: string) => void;
}

const TimeRangeInput: React.FC<TimeRangeInputProps> = ({
  startTime,
  endTime,
  onStartTimeChange,
  onEndTimeChange,
}) => {
  return (
    <Box sx={{ mb: 2 }}>
      <Typography variant="subtitle2" sx={{ mb: 1, color: '#666' }}>
        工作时段
      </Typography>
      <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
        <TextField
          label="开始时间"
          type="time"
          value={startTime}
          onChange={(e) => onStartTimeChange(e.target.value)}
          InputLabelProps={{ shrink: true }}
          inputProps={{ step: 300 }} // 5分钟步进
          sx={{ flex: 1 }}
        />
        <Typography variant="body2" sx={{ color: '#999' }}>至</Typography>
        <TextField
          label="结束时间"
          type="time"
          value={endTime}
          onChange={(e) => onEndTimeChange(e.target.value)}
          InputLabelProps={{ shrink: true }}
          inputProps={{ step: 300 }}
          sx={{ flex: 1 }}
        />
      </Box>
    </Box>
  );
};

export default TimeRangeInput;

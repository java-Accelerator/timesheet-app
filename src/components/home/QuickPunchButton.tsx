/** 快速打卡按钮 */

import React from 'react';
import { Button, Box } from '@mui/material';
import PunchClockIcon from '@mui/icons-material/PunchClock';

interface QuickPunchButtonProps {
  onPunchClick?: () => void;
}

const QuickPunchButton: React.FC<QuickPunchButtonProps> = ({ onPunchClick }) => {
  return (
    <Box sx={{ mb: 3 }}>
      <Button
        fullWidth
        variant="contained"
        color="warning"
        size="large"
        startIcon={<PunchClockIcon />}
        onClick={onPunchClick}
        sx={{
          py: 1.5,
          fontSize: '1.1rem',
          fontWeight: 700,
          borderRadius: 3,
          boxShadow: '0 4px 12px rgba(255,152,0,0.3)',
        }}
      >
        记录工时
      </Button>
    </Box>
  );
};

export default QuickPunchButton;

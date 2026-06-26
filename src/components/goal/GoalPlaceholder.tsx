/** 目标页占位组件 */

import React from 'react';
import { Card, CardContent, Typography, Box, Button } from '@mui/material';
import FlagIcon from '@mui/icons-material/Flag';

const GoalPlaceholder: React.FC = () => {
  return (
    <Box sx={{ textAlign: 'center', pt: 6 }}>
      <Card sx={{ maxWidth: 400, mx: 'auto' }}>
        <CardContent sx={{ py: 4 }}>
          <FlagIcon sx={{ fontSize: '3rem', color: '#ff9800', mb: 2 }} />
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
            薪资目标
          </Typography>
          <Typography variant="body1" sx={{ color: '#999', mb: 2 }}>
            设定月度薪资目标，追踪达成进度
          </Typography>
          <Typography variant="body2" sx={{ color: '#aaa', mb: 2 }}>
            即将上线：目标设定、进度追踪、激励提醒
          </Typography>
          <Button variant="outlined" color="warning" disabled>
            功能开发中
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
};

export default GoalPlaceholder;

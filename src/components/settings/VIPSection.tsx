/** VIP区域 - P2占位 */

import React from 'react';
import { Card, CardContent, Typography, Button } from '@mui/material';
import LockIcon from '@mui/icons-material/Lock';

const VIPSection: React.FC = () => {
  return (
    <Card sx={{ mb: 2, opacity: 0.7 }}>
      <CardContent sx={{ textAlign: 'center', py: 3 }}>
        <LockIcon sx={{ fontSize: '2rem', color: '#ff9800', mb: 1 }} />
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 0.5 }}>
          VIP 专享功能
        </Typography>
        <Typography variant="body2" sx={{ color: '#999', mb: 2 }}>
          数据导出 · 多设备同步 · 年度报告 · 高级统计
        </Typography>
        <Button variant="outlined" color="warning" disabled>
          即将上线
        </Button>
      </CardContent>
    </Card>
  );
};

export default VIPSection;

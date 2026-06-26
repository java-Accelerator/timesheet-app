/** 关于区域 */

import React from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';
import InfoIcon from '@mui/icons-material/Info';

const AboutSection: React.FC = () => {
  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
          <InfoIcon sx={{ color: '#1976d2' }} />
          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
            关于工时记录
          </Typography>
        </Box>
        <Typography variant="body2" sx={{ color: '#666', mb: 1 }}>
          工时记录 - 薪资守护工具 v1.0
        </Typography>
        <Typography variant="body2" sx={{ color: '#999' }}>
          蓝领工人的工时记录与薪资管理APP，让每一分辛苦都看得见。
        </Typography>
        <Typography variant="caption" sx={{ color: '#aaa', mt: 1, display: 'block' }}>
          数据存储于本地，安全可靠
        </Typography>
      </CardContent>
    </Card>
  );
};

export default AboutSection;

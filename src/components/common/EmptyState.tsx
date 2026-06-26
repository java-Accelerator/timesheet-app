/** 空状态组件 */

import React from 'react';
import { Box, Typography } from '@mui/material';
import InboxIcon from '@mui/icons-material/Inbox';

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  subtitle?: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({ icon, title, subtitle }) => {
  return (
    <Box sx={{ textAlign: 'center', py: 4 }}>
      <Box sx={{ mb: 1 }}>
        {icon || <InboxIcon sx={{ fontSize: '2.5rem', color: '#ccc' }} />}
      </Box>
      <Typography variant="subtitle1" sx={{ color: '#999', fontWeight: 500 }}>
        {title}
      </Typography>
      {subtitle && (
        <Typography variant="body2" sx={{ color: '#aaa', mt: 0.5 }}>
          {subtitle}
        </Typography>
      )}
    </Box>
  );
};

export default EmptyState;

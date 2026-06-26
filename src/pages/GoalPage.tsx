/** 目标页 - P2占位 */

import React from 'react';
import { Box } from '@mui/material';
import GoalPlaceholder from '../components/goal/GoalPlaceholder';

const GoalPage: React.FC = () => {
  return (
    <Box className="page-content" sx={{ px: 2, pt: 2 }}>
      <GoalPlaceholder />
    </Box>
  );
};

export default GoalPage;

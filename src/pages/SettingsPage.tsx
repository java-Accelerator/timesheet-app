/** 设置页 - 薪资设置 + VIP + 关于 */

import React from 'react';
import { Box } from '@mui/material';
import SalarySettingsForm from '../components/settings/SalarySettingsForm';
import RatePreviewCard from '../components/settings/RatePreviewCard';
import VIPSection from '../components/settings/VIPSection';
import AboutSection from '../components/settings/AboutSection';

const SettingsPage: React.FC = () => {
  return (
    <Box className="page-content" sx={{ px: 2, pt: 2 }}>
      {/* 薪资设置表单 */}
      <SalarySettingsForm />

      {/* 倍率时薪预览 */}
      <RatePreviewCard />

      {/* VIP（P2占位） */}
      <VIPSection />

      {/* 关于 */}
      <AboutSection />
    </Box>
  );
};

export default SettingsPage;

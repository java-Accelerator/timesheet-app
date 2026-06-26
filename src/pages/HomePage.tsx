/** 首页 - 当日收入为第一视觉焦点 */

import React from 'react';
import { Box } from '@mui/material';
import DailyIncomeCard from '../components/home/DailyIncomeCard';
import RecentRecordsList from '../components/home/RecentRecordsList';
import QuickPunchButton from '../components/home/QuickPunchButton';
import { usePunchStore } from '../stores/usePunchStore';

const HomePage: React.FC = () => {
  const selectedDate = usePunchStore((s) => s.selectedDate);

  return (
    <Box className="page-content" sx={{ px: 2, pt: 2 }}>
      {/* 当日收入卡片 - 第一视觉焦点 */}
      <DailyIncomeCard date={selectedDate} />

      {/* 快速打卡按钮 */}
      <QuickPunchButton />

      {/* 今日最近记录 */}
      <RecentRecordsList date={selectedDate} />
    </Box>
  );
};

export default HomePage;

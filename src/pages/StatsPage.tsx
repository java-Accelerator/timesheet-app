/** 统计页 - 月度汇总 */

import React from 'react';
import { Box, Typography, IconButton } from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import MonthlySummaryCard from '../components/stats/MonthlySummaryCard';
import CategoryBreakdown from '../components/stats/CategoryBreakdown';
import AllowanceSection from '../components/stats/AllowanceSection';
import DeductionSection from '../components/stats/DeductionSection';
import { usePunchStore } from '../stores/usePunchStore';
import { useStatsStore } from '../stores/useStatsStore';
import { formatMonthKeyChinese } from '../utils/formatters';
import { addMonths, subMonths, format } from 'date-fns';

const StatsPage: React.FC = () => {
  const selectedMonth = usePunchStore((s) => s.selectedMonth);
  const setSelectedMonth = usePunchStore((s) => s.setSelectedMonth);
  const getMonthlyStats = useStatsStore((s) => s.getMonthlyStats);

  const stats = getMonthlyStats(selectedMonth);
  const monthDate = new Date(selectedMonth + '-01');

  const handlePrevMonth = () => {
    const prev = subMonths(monthDate, 1);
    setSelectedMonth(format(prev, 'yyyy-MM'));
  };

  const handleNextMonth = () => {
    const next = addMonths(monthDate, 1);
    setSelectedMonth(format(next, 'yyyy-MM'));
  };

  return (
    <Box className="page-content" sx={{ px: 2, pt: 2 }}>
      {/* 月份导航 */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <IconButton onClick={handlePrevMonth} size="small">
          <ChevronLeftIcon />
        </IconButton>
        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
          {formatMonthKeyChinese(selectedMonth)} 统计
        </Typography>
        <IconButton onClick={handleNextMonth} size="small">
          <ChevronRightIcon />
        </IconButton>
      </Box>

      {/* 月度汇总卡片 */}
      <MonthlySummaryCard stats={stats} />

      {/* 分类明细 */}
      <CategoryBreakdown stats={stats} />

      {/* 补贴 */}
      <AllowanceSection monthKey={selectedMonth} totalAllowances={stats.allowances} />

      {/* 扣款 */}
      <DeductionSection monthKey={selectedMonth} totalDeductions={stats.deductions} />
    </Box>
  );
};

export default StatsPage;

/** 月度汇总卡片 */

import React from 'react';
import { Card, CardContent, Box, Typography, Divider } from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import { formatMoneyHighlight, formatHours } from '../../utils/formatters';
import type { MonthlyStats } from '../../models/types';

interface MonthlySummaryCardProps {
  stats: MonthlyStats;
}

const MonthlySummaryCard: React.FC<MonthlySummaryCardProps> = ({ stats }) => {
  const totalHours =
    stats.regular.hours +
    stats.overtime.hours +
    stats.weekend.hours +
    stats.holiday.hours +
    stats.dayRate.hours;

  return (
    <Card
      sx={{
        mb: 2,
        background: 'linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%)',
        border: '2px solid #ff9800',
      }}
    >
      <CardContent>
        {/* 总收入 */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
          <TrendingUpIcon sx={{ color: '#e65100' }} />
          <Typography variant="subtitle2" sx={{ color: '#e65100', fontWeight: 600 }}>
            月度总收入
          </Typography>
        </Box>
        <Typography
          variant="h2"
          sx={{
            fontSize: '2.5rem',
            fontWeight: 800,
            color: '#e65100',
            lineHeight: 1.2,
          }}
        >
          {formatMoneyHighlight(stats.totalEarnings)}
        </Typography>

        <Divider sx={{ my: 1.5, borderColor: '#ffcc80' }} />

        {/* 净收入 */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <AccountBalanceWalletIcon sx={{ color: '#1976d2', fontSize: '1rem' }} />
              <Typography variant="body2" sx={{ color: '#666' }}>
                净收入
              </Typography>
            </Box>
            <Typography variant="h6" sx={{ fontWeight: 700, color: '#1976d2' }}>
              {formatMoneyHighlight(stats.netEarnings)}
            </Typography>
          </Box>
          <Box sx={{ textAlign: 'right' }}>
            <Typography variant="body2" sx={{ color: '#666' }}>
              总工时
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 700, color: '#333' }}>
              {formatHours(totalHours)}
            </Typography>
          </Box>
        </Box>

        {/* 补贴/扣款摘要 */}
        <Box sx={{ display: 'flex', gap: 2, mt: 1 }}>
          {stats.allowances > 0 && (
            <Typography variant="caption" sx={{ color: '#2e7d32' }}>
              补贴 +{formatMoneyHighlight(stats.allowances)}
            </Typography>
          )}
          {stats.deductions > 0 && (
            <Typography variant="caption" sx={{ color: '#c62828' }}>
              扣款 -{formatMoneyHighlight(stats.deductions)}
            </Typography>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

export default MonthlySummaryCard;

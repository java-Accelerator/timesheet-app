/** 当日收入卡片 - 醒目大字显示 */

import React from 'react';
import { Card, CardContent, Box, Typography, Chip } from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import { usePunchStore } from '../../stores/usePunchStore';
import { formatMoneyHighlight, formatHours, formatDateChinese } from '../../utils/formatters';
import { RECORD_TYPE_LABELS } from '../../utils/constants';

interface DailyIncomeCardProps {
  date: string;
}

const DailyIncomeCard: React.FC<DailyIncomeCardProps> = ({ date }) => {
  const dayRecords = usePunchStore((s) => s.getDayRecords(date));

  const totalEarnings = dayRecords.reduce((sum, r) => sum + r.calculatedEarnings, 0);
  const totalHours = dayRecords.reduce((sum, r) => sum + r.calculatedHours, 0);
  const hasPunch = dayRecords.length > 0;

  return (
    <Card
      sx={{
        mb: 2,
        background: hasPunch
          ? 'linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%)'
          : 'linear-gradient(135deg, #f5f5f5 0%, #e0e0e0 100%)',
        border: hasPunch ? '2px solid #ff9800' : '1px solid #e0e0e0',
        overflow: 'visible',
      }}
    >
      <CardContent sx={{ pb: '16px !important' }}>
        {/* 日期标题 */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <Typography variant="subtitle2" sx={{ color: '#666' }}>
            {formatDateChinese(date)}
          </Typography>
          {hasPunch && (
            <Chip
              icon={<TrendingUpIcon />}
              label="已打卡"
              size="small"
              color="warning"
              sx={{ ml: 1 }}
            />
          )}
        </Box>

        {/* 收入大字 */}
        {hasPunch ? (
          <Box>
            <Typography
              variant="h2"
              sx={{
                fontSize: '2.5rem',
                fontWeight: 800,
                color: '#e65100',
                lineHeight: 1.2,
                mb: 0.5,
              }}
            >
              {formatMoneyHighlight(totalEarnings)}
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
              <Typography variant="body2" sx={{ color: '#666' }}>
                总工时：{formatHours(totalHours)}
              </Typography>
              <Typography variant="body2" sx={{ color: '#666' }}>
                · {dayRecords.length}条记录
              </Typography>
            </Box>
            {/* 各记录类型摘要 */}
            <Box sx={{ display: 'flex', gap: 0.5, mt: 1, flexWrap: 'wrap' }}>
              {dayRecords.map((r) => (
                <Chip
                  key={r.id}
                  label={`${RECORD_TYPE_LABELS[r.recordType]} ${formatMoneyHighlight(r.calculatedEarnings)}`}
                  size="small"
                  sx={{
                    fontSize: '0.75rem',
                    backgroundColor: 'rgba(255,152,0,0.15)',
                    color: '#e65100',
                  }}
                />
              ))}
            </Box>
          </Box>
        ) : (
          <Box>
            <Typography
              variant="h4"
              sx={{
                fontSize: '1.5rem',
                fontWeight: 600,
                color: '#999',
                lineHeight: 1.4,
              }}
            >
              今日未打卡
            </Typography>
            <Typography variant="body2" sx={{ color: '#aaa', mt: 0.5 }}>
              点击下方按钮开始记录工时
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default DailyIncomeCard;

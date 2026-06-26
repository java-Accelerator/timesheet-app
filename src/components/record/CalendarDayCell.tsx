/** 日历日单元格 */

import React from 'react';
import { Box, Typography } from '@mui/material';
import { SHIFT_CONFIGS } from '../../utils/constants';
import type { DayCellData } from '../../models/types';

interface CalendarDayCellProps {
  dayData: DayCellData;
  isToday: boolean;
  onClick: () => void;
}

const CalendarDayCell: React.FC<CalendarDayCellProps> = ({ dayData, isToday, onClick }) => {
  const { date, hasPunch, totalEarnings, records } = dayData;
  const dayNum = parseInt(date.split('-')[2], 10);

  // 获取主要班次图标
  const shiftIcon = hasPunch && records.length > 0 ? SHIFT_CONFIGS[records[0].shift]?.icon : '';

  return (
    <Box
      onClick={onClick}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        py: 0.5,
        px: 0.25,
        borderRadius: 2,
        cursor: 'pointer',
        minHeight: 52,
        transition: 'background-color 0.2s',
        backgroundColor: isToday
          ? '#e3f2fd'
          : hasPunch
            ? '#fff8e1'
            : 'transparent',
        border: isToday ? '1.5px solid #1976d2' : 'none',
        '&:hover': {
          backgroundColor: hasPunch ? '#ffe0b2' : '#f5f5f5',
        },
      }}
    >
      {/* 日期数字 */}
      <Typography
        variant="body2"
        sx={{
          fontWeight: isToday ? 700 : 400,
          color: isToday ? '#1976d2' : '#333',
          fontSize: '0.85rem',
          lineHeight: 1,
        }}
      >
        {dayNum}
      </Typography>

      {/* 班次图标 */}
      {hasPunch && shiftIcon && (
        <Typography sx={{ fontSize: '0.8rem', lineHeight: 1, mt: 0.25 }}>
          {shiftIcon}
        </Typography>
      )}

      {/* 收入/工时摘要 */}
      {hasPunch && (
        <Typography
          variant="caption"
          sx={{
            fontSize: '0.6rem',
            color: '#e65100',
            fontWeight: 600,
            lineHeight: 1,
            mt: 0.25,
          }}
        >
          {totalEarnings > 0 ? `¥${totalEarnings.toFixed(0)}` : ''}
        </Typography>
      )}
    </Box>
  );
};

export default CalendarDayCell;

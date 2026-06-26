/** 日历月视图 */

import React from 'react';
import { Box, Typography, IconButton } from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import CalendarDayCell from './CalendarDayCell';
import { usePunchStore } from '../../stores/usePunchStore';
import { formatMonthKeyChinese } from '../../utils/formatters';
import {
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  getDay,
  addMonths,
  subMonths,
  format,
} from 'date-fns';

interface CalendarMonthViewProps {
  onDayClick: (date: string) => void;
}

const CalendarMonthView: React.FC<CalendarMonthViewProps> = ({ onDayClick }) => {
  const selectedMonth = usePunchStore((s) => s.selectedMonth);
  const setSelectedMonth = usePunchStore((s) => s.setSelectedMonth);
  const setSelectedDate = usePunchStore((s) => s.setSelectedDate);
  const records = usePunchStore((s) => s.records);

  // 解析月份
  const monthDate = new Date(selectedMonth + '-01');
  const monthStart = startOfMonth(monthDate);
  const monthEnd = endOfMonth(monthDate);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

  // 星期标题行
  const weekHeaders = ['日', '一', '二', '三', '四', '五', '六'];

  // 月份开头空格（周日为0）
  const firstDayOffset = getDay(monthStart);

  // 前一月
  const handlePrevMonth = () => {
    const prev = subMonths(monthDate, 1);
    setSelectedMonth(format(prev, 'yyyy-MM'));
  };

  // 后一月
  const handleNextMonth = () => {
    const next = addMonths(monthDate, 1);
    setSelectedMonth(format(next, 'yyyy-MM'));
  };

  // 获取某日的打卡记录摘要
  const getDayData = (dateStr: string) => {
    const dayRecords = records.filter((r) => r.date === dateStr);
    const totalEarnings = dayRecords.reduce((sum, r) => sum + r.calculatedEarnings, 0);
    const totalHours = dayRecords.reduce((sum, r) => sum + r.calculatedHours, 0);
    const hasPunch = dayRecords.length > 0;

    return {
      date: dateStr,
      shiftLabel: hasPunch ? dayRecords[0].shift : '',
      shiftIcon: hasPunch ? '' : '',
      totalHours,
      totalEarnings,
      records: dayRecords,
      hasPunch,
    };
  };

  return (
    <Box sx={{ mb: 2 }}>
      {/* 月份导航 */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
        <IconButton onClick={handlePrevMonth} size="small">
          <ChevronLeftIcon />
        </IconButton>
        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
          {formatMonthKeyChinese(selectedMonth)}
        </Typography>
        <IconButton onClick={handleNextMonth} size="small">
          <ChevronRightIcon />
        </IconButton>
      </Box>

      {/* 星期标题 */}
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', mb: 0.5 }}>
        {weekHeaders.map((h) => (
          <Typography
            key={h}
            variant="caption"
            sx={{
              textAlign: 'center',
              color: '#999',
              fontWeight: 500,
              py: 0.5,
            }}
          >
            {h}
          </Typography>
        ))}
      </Box>

      {/* 日期网格 */}
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 0.5 }}>
        {/* 前置空格 */}
        {Array.from({ length: firstDayOffset }).map((_, i) => (
          <Box key={`empty-${i}`} />
        ))}

        {/* 每日单元格 */}
        {daysInMonth.map((day) => {
          const dateStr = format(day, 'yyyy-MM-dd');
          const dayData = getDayData(dateStr);
          return (
            <CalendarDayCell
              key={dateStr}
              dayData={dayData}
              isToday={dateStr === format(new Date(), 'yyyy-MM-dd')}
              onClick={() => {
                setSelectedDate(dateStr);
                onDayClick(dateStr);
              }}
            />
          );
        })}
      </Box>
    </Box>
  );
};

export default CalendarMonthView;

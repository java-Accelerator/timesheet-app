/** 记录页 - 日历月视图 + 打卡入口 */

import React, { useState } from 'react';
import { Box } from '@mui/material';
import CalendarMonthView from '../components/record/CalendarMonthView';
import PunchDetailDialog from '../components/record/PunchDetailDialog';

const RecordPage: React.FC = () => {
  const [detailOpen, setDetailOpen] = useState(false);
  const [detailDate, setDetailDate] = useState('');

  const handleDayClick = (date: string) => {
    setDetailDate(date);
    setDetailOpen(true);
  };

  const handleCloseDetail = () => {
    setDetailOpen(false);
    setDetailDate('');
  };

  return (
    <Box className="page-content" sx={{ px: 2, pt: 2 }}>
      <CalendarMonthView onDayClick={handleDayClick} />
      <PunchDetailDialog
        open={detailOpen}
        date={detailDate}
        onClose={handleCloseDetail}
      />
    </Box>
  );
};

export default RecordPage;

/** 打卡结果预览 */

import React from 'react';
import { Card, CardContent, Box, Typography, Divider } from '@mui/material';
import PaymentsIcon from '@mui/icons-material/Payments';
import ScheduleIcon from '@mui/icons-material/Schedule';
import { formatMoneyHighlight, formatHours } from '../../utils/formatters';
import { RECORD_TYPE_LABELS } from '../../utils/constants';
import type { RecordType } from '../../models/types';

interface PunchResultPreviewProps {
  earnings: number;
  hours: number;
  recordType: RecordType;
}

const PunchResultPreview: React.FC<PunchResultPreviewProps> = ({ earnings, hours, recordType }) => {
  return (
    <Card
      sx={{
        mt: 2,
        background: 'linear-gradient(135deg, #fff8e1 0%, #ffe0b2 100%)',
        border: '1px solid #ffcc80',
      }}
    >
      <CardContent>
        <Typography variant="subtitle2" sx={{ mb: 1, color: '#e65100', fontWeight: 600 }}>
          收入预估
        </Typography>
        <Divider sx={{ mb: 1.5 }} />
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <PaymentsIcon sx={{ color: '#e65100' }} />
            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                color: '#e65100',
                fontSize: '1.8rem',
              }}
            >
              {formatMoneyHighlight(earnings)}
            </Typography>
          </Box>
          {recordType !== 'dayRate' && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <ScheduleIcon sx={{ color: '#666', fontSize: '1rem' }} />
              <Typography variant="body2" sx={{ color: '#666' }}>
                {formatHours(hours)}
              </Typography>
            </Box>
          )}
        </Box>
        <Typography variant="caption" sx={{ color: '#999', mt: 0.5, display: 'block' }}>
          {RECORD_TYPE_LABELS[recordType]}
          {recordType !== 'dayRate' && hours > 8 && ' · 正班>8h自动拆分加班'}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default PunchResultPreview;

/** 倍率时薪预览卡片 */

import React from 'react';
import { Card, CardContent, Box, Typography, Divider } from '@mui/material';
import { useSettingsStore } from '../../stores/useSettingsStore';
import { formatMoney } from '../../utils/formatters';
import { RECORD_TYPE_LABELS } from '../../utils/constants';

const RatePreviewCard: React.FC = () => {
  const getCalculatedRates = useSettingsStore((s) => s.getCalculatedRates);

  const rates = getCalculatedRates();

  const rateItems = [
    { label: '基础时薪', value: rates.hourlyRate, color: '#333' },
    { label: `${RECORD_TYPE_LABELS.regular}时薪`, value: rates.regularRate, color: '#1976d2' },
    { label: `${RECORD_TYPE_LABELS.overtime}时薪`, value: rates.overtimeRate, color: '#e65100' },
    { label: `${RECORD_TYPE_LABELS.weekend}时薪`, value: rates.weekendRate, color: '#2e7d32' },
    { label: `${RECORD_TYPE_LABELS.holiday}时薪`, value: rates.holidayRate, color: '#c62828' },
  ];

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
          时薪预览
        </Typography>
        <Typography variant="caption" sx={{ color: '#aaa', mb: 1, display: 'block' }}>
          当前设置下的各倍率时薪
        </Typography>
        <Divider sx={{ mb: 1 }} />
        {rateItems.map((item) => (
          <Box
            key={item.label}
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              py: 0.75,
            }}
          >
            <Typography variant="body2" sx={{ color: item.color, fontWeight: 500 }}>
              {item.label}
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 700, color: item.color }}>
              {formatMoney(item.value)}/h
            </Typography>
          </Box>
        ))}
      </CardContent>
    </Card>
  );
};

export default RatePreviewCard;

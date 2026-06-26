/** 分类明细拆分 */

import React from 'react';
import { Box, Typography } from '@mui/material';
import CategoryItem from './CategoryItem';
import type { MonthlyStats } from '../../models/types';
import { CATEGORY_ORDER, RECORD_TYPE_LABELS } from '../../utils/constants';

interface CategoryBreakdownProps {
  stats: MonthlyStats;
}

const CategoryBreakdown: React.FC<CategoryBreakdownProps> = ({ stats }) => {
  const categories = CATEGORY_ORDER.map((key) => ({
    key,
    label: RECORD_TYPE_LABELS[key],
    data: stats[key as keyof Pick<MonthlyStats, 'regular' | 'overtime' | 'weekend' | 'holiday' | 'dayRate'>],
  }));

  const hasAnyData = categories.some((c) => c.data.days > 0);

  if (!hasAnyData) {
    return (
      <Box sx={{ textAlign: 'center', py: 3 }}>
        <Typography variant="body2" sx={{ color: '#999' }}>
          本月暂无打卡记录
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ mb: 2 }}>
      <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
        分类明细
      </Typography>
      {categories.map((cat) => (
        <CategoryItem
          key={cat.key}
          label={cat.label}
          typeKey={cat.key}
          days={cat.data.days}
          hours={cat.data.hours}
          earnings={cat.data.earnings}
        />
      ))}
    </Box>
  );
};

export default CategoryBreakdown;

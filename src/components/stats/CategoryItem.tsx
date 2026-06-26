/** 分类条目 */

import React from 'react';
import { Box, Typography, Card, CardContent, Chip } from '@mui/material';
import { formatMoney, formatHours, formatDays } from '../../utils/formatters';

interface CategoryItemProps {
  label: string;
  typeKey: string;
  days: number;
  hours: number;
  earnings: number;
}

const CATEGORY_COLORS: Record<string, string> = {
  regular: '#1976d2',
  overtime: '#e65100',
  weekend: '#2e7d32',
  holiday: '#c62828',
  dayRate: '#7b1fa2',
};

const CategoryItem: React.FC<CategoryItemProps> = ({ label, typeKey, days, hours, earnings }) => {
  if (days === 0) return null;

  const color = CATEGORY_COLORS[typeKey] || '#666';

  return (
    <Card
      sx={{
        mb: 1,
        borderLeft: `4px solid ${color}`,
        boxShadow: 'none',
        borderRadius: '0 8px 8px 0',
      }}
    >
      <CardContent sx={{ py: 1.5, '&:last-child': { pb: 1.5 } }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Chip
              label={label}
              size="small"
              sx={{
                backgroundColor: color + '15',
                color: color,
                fontWeight: 600,
                fontSize: '0.7rem',
              }}
            />
            <Typography variant="caption" sx={{ color: '#999' }}>
              {formatDays(days)} · {formatHours(hours)}
            </Typography>
          </Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 700, color: color }}>
            {formatMoney(earnings)}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default CategoryItem;

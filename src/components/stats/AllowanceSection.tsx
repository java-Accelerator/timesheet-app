/** 补贴区域 */

import React, { useState } from 'react';
import { Box, Typography, List, ListItem, ListItemText, IconButton, Button, Chip } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import AllowanceDeductionForm from './AllowanceDeductionForm';
import { useStatsStore } from '../../stores/useStatsStore';
import { formatMoney } from '../../utils/formatters';

interface AllowanceSectionProps {
  monthKey: string;
  totalAllowances: number;
}

const AllowanceSection: React.FC<AllowanceSectionProps> = ({ monthKey, totalAllowances }) => {
  const allowancesDeductions = useStatsStore((s) => s.allowancesDeductions);
  const deleteAllowanceDeduction = useStatsStore((s) => s.deleteAllowanceDeduction);
  const [showForm, setShowForm] = useState(false);

  const monthAllowances = allowancesDeductions.filter(
    (ad) => ad.type === 'allowance' && ad.date.startsWith(monthKey)
  );

  return (
    <Box sx={{ mb: 2 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#2e7d32' }}>
            补贴
          </Typography>
          {totalAllowances > 0 && (
            <Chip
              label={`+${formatMoney(totalAllowances)}`}
              size="small"
              color="success"
              sx={{ fontSize: '0.7rem' }}
            />
          )}
        </Box>
        <Button
          size="small"
          startIcon={<AddIcon />}
          onClick={() => setShowForm(true)}
          sx={{ color: '#2e7d32' }}
        >
          添加
        </Button>
      </Box>

      {showForm && (
        <AllowanceDeductionForm
          type="allowance"
          monthKey={monthKey}
          onSave={() => setShowForm(false)}
          onCancel={() => setShowForm(false)}
        />
      )}

      {monthAllowances.length > 0 && (
        <List sx={{ bgcolor: 'white', borderRadius: 2 }}>
          {monthAllowances.map((ad) => (
            <ListItem
              key={ad.id}
              secondaryAction={
                <IconButton
                  edge="end"
                  onClick={() => deleteAllowanceDeduction(ad.id)}
                  size="small"
                  sx={{ color: '#ccc' }}
                >
                  <DeleteOutlineIcon fontSize="small" />
                </IconButton>
              }
            >
              <ListItemText
                primary={
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    {ad.name}
                  </Typography>
                }
                secondary={formatMoney(ad.amount)}
              />
            </ListItem>
          ))}
        </List>
      )}
    </Box>
  );
};

export default AllowanceSection;

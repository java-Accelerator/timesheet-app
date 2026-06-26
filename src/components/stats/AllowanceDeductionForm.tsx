/** 补贴/扣款添加表单 */

import React, { useState } from 'react';
import { Box, TextField, Button, Typography, RadioGroup, FormControlLabel, Radio } from '@mui/material';
import { useStatsStore } from '../../stores/useStatsStore';
import type { AllowanceDeductionType } from '../../models/types';

interface AllowanceDeductionFormProps {
  type: AllowanceDeductionType;
  monthKey: string;
  onSave: () => void;
  onCancel: () => void;
}

const AllowanceDeductionForm: React.FC<AllowanceDeductionFormProps> = ({ type, monthKey, onSave, onCancel }) => {
  const addAllowanceDeduction = useStatsStore((s) => s.addAllowanceDeduction);
  const [name, setName] = useState('');
  const [amount, setAmount] = useState(0);
  const [date, setDate] = useState(monthKey + '-01');
  const [selectedType, setSelectedType] = useState<AllowanceDeductionType>(type);
  const [error, setError] = useState('');

  const handleSave = () => {
    if (!name.trim()) {
      setError('请输入名称');
      return;
    }
    if (amount <= 0) {
      setError('金额必须大于0');
      return;
    }

    addAllowanceDeduction(name.trim(), amount, date, selectedType);
    onSave();
  };

  return (
    <Box sx={{ bgcolor: 'white', borderRadius: 2, p: 2, mb: 1 }}>
      <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
        {selectedType === 'allowance' ? '添加补贴' : '添加扣款'}
      </Typography>

      <RadioGroup
        row
        value={selectedType}
        onChange={(e) => setSelectedType(e.target.value as AllowanceDeductionType)}
        sx={{ mb: 1 }}
      >
        <FormControlLabel value="allowance" control={<Radio size="small" color="success" />} label="补贴" />
        <FormControlLabel value="deduction" control={<Radio size="small" color="error" />} label="扣款" />
      </RadioGroup>

      <TextField
        label="名称"
        value={name}
        onChange={(e) => setName(e.target.value)}
        fullWidth
        size="small"
        sx={{ mb: 1 }}
      />

      <TextField
        label="金额（元）"
        type="number"
        value={amount || ''}
        onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
        fullWidth
        size="small"
        inputProps={{ min: 0, step: 10 }}
        sx={{ mb: 1 }}
        InputProps={{
          startAdornment: <Typography sx={{ mr: 1, color: '#999' }}>¥</Typography>,
        }}
      />

      <TextField
        label="日期"
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        fullWidth
        size="small"
        InputLabelProps={{ shrink: true }}
        sx={{ mb: 2 }}
      />

      {error && (
        <Typography variant="caption" sx={{ color: '#c62828', mb: 1, display: 'block' }}>
          {error}
        </Typography>
      )}

      <Box sx={{ display: 'flex', gap: 1 }}>
        <Button variant="contained" color={selectedType === 'allowance' ? 'success' : 'error'} onClick={handleSave} fullWidth>
          保存
        </Button>
        <Button variant="outlined" onClick={onCancel} fullWidth>
          取消
        </Button>
      </Box>
    </Box>
  );
};

export default AllowanceDeductionForm;

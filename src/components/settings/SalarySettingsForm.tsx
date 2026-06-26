/** 薪资设置表单 */

import React, { useState } from 'react';
import { Card, CardContent, Box, Typography, TextField, MenuItem, Button, Snackbar, Alert } from '@mui/material';
import { useSettingsStore } from '../../stores/useSettingsStore';
import { CALCULATION_RULE_LABELS } from '../../utils/constants';
import { validateSalarySettings } from '../../utils/validators';
import type { CalculationRule } from '../../models/types';

const SalarySettingsForm: React.FC = () => {
  const settings = useSettingsStore((s) => s.settings);
  const updateSettings = useSettingsStore((s) => s.updateSettings);
  const resetSettings = useSettingsStore((s) => s.resetSettings);
  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({
    open: false,
    message: '',
    severity: 'success',
  });

  const handleSave = () => {
    const validation = validateSalarySettings(settings);
    if (!validation.isValid) {
      setSnackbar({ open: true, message: validation.errors[0], severity: 'error' });
      return;
    }
    setSnackbar({ open: true, message: '设置已保存', severity: 'success' });
  };

  const handleReset = () => {
    resetSettings();
    setSnackbar({ open: true, message: '已恢复默认设置', severity: 'success' });
  };

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
          薪资设置
        </Typography>

        {/* 计算规则选择 */}
        <TextField
          select
          label="计算规则"
          value={settings.calculationRule}
          onChange={(e) => updateSettings({ calculationRule: e.target.value as CalculationRule })}
          fullWidth
          sx={{ mb: 2 }}
        >
          <MenuItem value="base_salary_divide">{CALCULATION_RULE_LABELS.base_salary_divide}</MenuItem>
          <MenuItem value="fixed_hourly">{CALCULATION_RULE_LABELS.fixed_hourly}</MenuItem>
        </TextField>

        {/* 底薪（base_salary_divide 模式） */}
        {settings.calculationRule === 'base_salary_divide' && (
          <>
            <TextField
              label="月底薪（元）"
              type="number"
              value={settings.baseSalary}
              onChange={(e) => updateSettings({ baseSalary: parseFloat(e.target.value) || 0 })}
              fullWidth
              inputProps={{ min: 0, step: 500 }}
              sx={{ mb: 2 }}
              InputProps={{
                startAdornment: <Typography sx={{ mr: 1, color: '#999' }}>¥</Typography>,
              }}
            />
            <TextField
              label="月标准工时（小时）"
              type="number"
              value={settings.monthlyStandardHours}
              onChange={(e) => updateSettings({ monthlyStandardHours: parseFloat(e.target.value) || 0 })}
              fullWidth
              inputProps={{ min: 0, step: 1 }}
              sx={{ mb: 2 }}
            />
          </>
        )}

        {/* 固定时薪（fixed_hourly 模式） */}
        {settings.calculationRule === 'fixed_hourly' && (
          <TextField
            label="固定时薪（元/小时）"
            type="number"
            value={settings.fixedHourlyRate}
            onChange={(e) => updateSettings({ fixedHourlyRate: parseFloat(e.target.value) || 0 })}
            fullWidth
            inputProps={{ min: 0, step: 5 }}
            sx={{ mb: 2 }}
            InputProps={{
              startAdornment: <Typography sx={{ mr: 1, color: '#999' }}>¥</Typography>,
            }}
          />
        )}

        {/* 倍率设置 */}
        <Typography variant="subtitle2" sx={{ mb: 1, color: '#666' }}>
          倍率设置
        </Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.5, mb: 2 }}>
          <TextField
            label="正班倍率"
            type="number"
            value={settings.regularMultiplier}
            onChange={(e) => updateSettings({ regularMultiplier: parseFloat(e.target.value) || 0 })}
            inputProps={{ min: 0, step: 0.1 }}
            size="small"
          />
          <TextField
            label="加班倍率"
            type="number"
            value={settings.overtimeMultiplier}
            onChange={(e) => updateSettings({ overtimeMultiplier: parseFloat(e.target.value) || 0 })}
            inputProps={{ min: 0, step: 0.1 }}
            size="small"
          />
          <TextField
            label="周末倍率"
            type="number"
            value={settings.weekendMultiplier}
            onChange={(e) => updateSettings({ weekendMultiplier: parseFloat(e.target.value) || 0 })}
            inputProps={{ min: 0, step: 0.1 }}
            size="small"
          />
          <TextField
            label="节假日倍率"
            type="number"
            value={settings.holidayMultiplier}
            onChange={(e) => updateSettings({ holidayMultiplier: parseFloat(e.target.value) || 0 })}
            inputProps={{ min: 0, step: 0.1 }}
            size="small"
          />
        </Box>

        {/* 操作按钮 */}
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button variant="contained" onClick={handleSave} fullWidth>
            保存设置
          </Button>
          <Button variant="outlined" onClick={handleReset} fullWidth>
            恢复默认
          </Button>
        </Box>

        <Snackbar
          open={snackbar.open}
          autoHideDuration={3000}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert
            onClose={() => setSnackbar({ ...snackbar, open: false })}
            severity={snackbar.severity}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </CardContent>
    </Card>
  );
};

export default SalarySettingsForm;

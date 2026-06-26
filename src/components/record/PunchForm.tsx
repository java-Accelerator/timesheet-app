/** 打卡表单 - 综合打卡入口 */

import React, { useState, useEffect, useCallback } from 'react';
import { Box, Button, Snackbar, Alert } from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import ShiftSelector from './ShiftSelector';
import RecordTypeSelector from './RecordTypeSelector';
import PunchModeToggle from './PunchModeToggle';
import TimeRangeInput from './TimeRangeInput';
import DurationInput from './DurationInput';
import DayRateInput from './DayRateInput';
import PunchResultPreview from './PunchResultPreview';
import { usePunchStore } from '../../stores/usePunchStore';
import { useSettingsStore } from '../../stores/useSettingsStore';
import { calculateEarnings, calculateDayRateEarnings } from '../../services/salaryCalculator';
import { calculateDurationHours } from '../../services/timeCalculator';
import { validatePunchForm } from '../../utils/validators';
import { SHIFT_CONFIGS } from '../../utils/constants';
import type { PunchFormState, ShiftKey, RecordType, PunchMode } from '../../models/types';

interface PunchFormProps {
  date: string;
  onSave?: (recordId: string) => void;
}

const PunchForm: React.FC<PunchFormProps> = ({ date, onSave }) => {
  const settings = useSettingsStore((s) => s.settings);
  const addRecord = usePunchStore((s) => s.addRecord);

  const [form, setForm] = useState<PunchFormState>({
    selectedShift: 'day',
    selectedRecordType: 'regular',
    selectedPunchMode: 'timeRange',
    startTime: SHIFT_CONFIGS.day.defaultStartTime,
    endTime: SHIFT_CONFIGS.day.defaultEndTime,
    durationHours: 0,
    dayRateAmount: 0,
    previewEarnings: 0,
    previewHours: 0,
  });

  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({
    open: false,
    message: '',
    severity: 'success',
  });

  // 更新预览
  const updatePreview = useCallback(() => {
    let durationHours = form.durationHours;
    if (form.selectedPunchMode === 'timeRange') {
      durationHours = calculateDurationHours(form.startTime, form.endTime);
    }

    let previewEarnings: number;
    if (form.selectedRecordType === 'dayRate') {
      previewEarnings = calculateDayRateEarnings(form.dayRateAmount);
    } else {
      previewEarnings = calculateEarnings({
        recordType: form.selectedRecordType,
        hours: durationHours,
        settings,
      });
    }

    setForm((prev) => ({
      ...prev,
      durationHours: form.selectedPunchMode === 'timeRange' ? durationHours : prev.durationHours,
      previewEarnings,
      previewHours: durationHours,
    }));
  }, [form.selectedShift, form.selectedRecordType, form.selectedPunchMode,
      form.startTime, form.endTime, form.durationHours, form.dayRateAmount, settings]);

  useEffect(() => {
    updatePreview();
  }, [updatePreview]);

  // 班次切换时自动填充默认时间
  const handleShiftChange = (shift: ShiftKey) => {
    const config = SHIFT_CONFIGS[shift];
    setForm((prev) => ({
      ...prev,
      selectedShift: shift,
      startTime: config.defaultStartTime,
      endTime: config.defaultEndTime,
    }));
  };

  const handleRecordTypeChange = (type: RecordType) => {
    setForm((prev) => ({
      ...prev,
      selectedRecordType: type,
    }));
  };

  const handlePunchModeChange = (mode: PunchMode) => {
    setForm((prev) => ({
      ...prev,
      selectedPunchMode: mode,
    }));
  };

  const handleStartTimeChange = (time: string) => {
    setForm((prev) => ({ ...prev, startTime: time }));
  };

  const handleEndTimeChange = (time: string) => {
    setForm((prev) => ({ ...prev, endTime: time }));
  };

  const handleDurationChange = (hours: number) => {
    setForm((prev) => ({ ...prev, durationHours: hours }));
  };

  const handleDayRateChange = (amount: number) => {
    setForm((prev) => ({ ...prev, dayRateAmount: amount }));
  };

  const handleSave = () => {
    const validation = validatePunchForm(form);
    if (!validation.isValid) {
      setSnackbar({ open: true, message: validation.errors[0], severity: 'error' });
      return;
    }

    const record = addRecord(form, date);
    setSnackbar({ open: true, message: '打卡记录已保存', severity: 'success' });
    if (onSave) onSave(record.id);
  };

  return (
    <Box>
      {/* 班次选择 */}
      <ShiftSelector value={form.selectedShift} onChange={handleShiftChange} />

      {/* 记录类型选择 */}
      <RecordTypeSelector value={form.selectedRecordType} onChange={handleRecordTypeChange} />

      {/* 打卡模式切换（非日结时显示） */}
      {form.selectedRecordType !== 'dayRate' && (
        <PunchModeToggle value={form.selectedPunchMode} onChange={handlePunchModeChange} />
      )}

      {/* 时间输入区域 */}
      {form.selectedRecordType === 'dayRate' ? (
        <DayRateInput value={form.dayRateAmount} onChange={handleDayRateChange} />
      ) : form.selectedPunchMode === 'timeRange' ? (
        <TimeRangeInput
          startTime={form.startTime}
          endTime={form.endTime}
          onStartTimeChange={handleStartTimeChange}
          onEndTimeChange={handleEndTimeChange}
        />
      ) : (
        <DurationInput value={form.durationHours} onChange={handleDurationChange} />
      )}

      {/* 收入预览 */}
      <PunchResultPreview
        earnings={form.previewEarnings}
        hours={form.previewHours}
        recordType={form.selectedRecordType}
      />

      {/* 保存按钮 */}
      <Button
        fullWidth
        variant="contained"
        color="primary"
        size="large"
        startIcon={<SaveIcon />}
        onClick={handleSave}
        sx={{ mt: 2, py: 1.5, fontWeight: 700 }}
      >
        保存记录
      </Button>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default PunchForm;

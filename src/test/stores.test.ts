/** Zustand Store 测试 - P0 测试 */

import { describe, it, expect, beforeEach } from 'vitest';
import { usePunchStore } from '../stores/usePunchStore';
import { useSettingsStore } from '../stores/useSettingsStore';
import type { PunchFormState, SalarySettings } from '../models/types';

// ─── useSettingsStore 测试 ───

describe('useSettingsStore', () => {
  beforeEach(() => {
    // 重置为默认设置
    useSettingsStore.getState().resetSettings();
  });

  describe('updateSettings', () => {
    it('部分更新：修改 baseSalary', () => {
      useSettingsStore.getState().updateSettings({ baseSalary: 8000 });
      const settings = useSettingsStore.getState().settings;
      expect(settings.baseSalary).toBe(8000);
      // 其他字段保持默认
      expect(settings.monthlyStandardHours).toBe(174);
    });

    it('部分更新：修改 calculationRule', () => {
      useSettingsStore.getState().updateSettings({ calculationRule: 'fixed_hourly' });
      const settings = useSettingsStore.getState().settings;
      expect(settings.calculationRule).toBe('fixed_hourly');
      expect(settings.baseSalary).toBe(5000); // 保持默认
    });

    it('部分更新：修改多个字段', () => {
      useSettingsStore.getState().updateSettings({
        baseSalary: 8000,
        monthlyStandardHours: 200,
        calculationRule: 'fixed_hourly',
        fixedHourlyRate: 50,
      });
      const settings = useSettingsStore.getState().settings;
      expect(settings.baseSalary).toBe(8000);
      expect(settings.monthlyStandardHours).toBe(200);
      expect(settings.calculationRule).toBe('fixed_hourly');
      expect(settings.fixedHourlyRate).toBe(50);
    });
  });

  describe('resetSettings', () => {
    it('重置后恢复默认值', () => {
      useSettingsStore.getState().updateSettings({ baseSalary: 9999 });
      useSettingsStore.getState().resetSettings();
      const settings = useSettingsStore.getState().settings;
      expect(settings.baseSalary).toBe(5000);
      expect(settings.monthlyStandardHours).toBe(174);
      expect(settings.calculationRule).toBe('base_salary_divide');
      expect(settings.fixedHourlyRate).toBe(30);
      expect(settings.regularMultiplier).toBe(1.0);
      expect(settings.overtimeMultiplier).toBe(1.5);
      expect(settings.weekendMultiplier).toBe(2.0);
      expect(settings.holidayMultiplier).toBe(3.0);
    });
  });

  describe('getCalculatedRates', () => {
    it('底薪÷174模式 → 正确计算倍率时薪', () => {
      const rates = useSettingsStore.getState().getCalculatedRates();
      const expectedHourly = 5000 / 174;
      expect(rates.hourlyRate).toBeCloseTo(expectedHourly, 2);
      expect(rates.regularRate).toBeCloseTo(expectedHourly * 1.0, 2);
      expect(rates.overtimeRate).toBeCloseTo(expectedHourly * 1.5, 2);
      expect(rates.weekendRate).toBeCloseTo(expectedHourly * 2.0, 2);
      expect(rates.holidayRate).toBeCloseTo(expectedHourly * 3.0, 2);
    });

    it('固定时薪模式 → 直接返回 fixedHourlyRate 为基础', () => {
      useSettingsStore.getState().updateSettings({ calculationRule: 'fixed_hourly' });
      const rates = useSettingsStore.getState().getCalculatedRates();
      expect(rates.hourlyRate).toBe(30);
      expect(rates.regularRate).toBe(30);
      expect(rates.overtimeRate).toBe(45);
      expect(rates.weekendRate).toBe(60);
      expect(rates.holidayRate).toBe(90);
    });
  });
});

// ─── usePunchStore 测试 ───

// 注意：usePunchStore依赖useSettingsStore，需要在测试前确保settings已初始化
describe('usePunchStore', () => {
  beforeEach(() => {
    // 重置两个store
    useSettingsStore.getState().resetSettings();
    usePunchStore.setState({
      records: [],
      selectedDate: '2024-01-15',
      selectedMonth: '2024-01',
    });
  });

  describe('addRecord', () => {
    it('时长打卡模式：正常添加正班记录', () => {
      const form: PunchFormState = {
        selectedShift: 'day',
        selectedRecordType: 'regular',
        selectedPunchMode: 'duration',
        startTime: '',
        endTime: '',
        durationHours: 8,
        dayRateAmount: 0,
        previewEarnings: 0,
        previewHours: 0,
      };
      const record = usePunchStore.getState().addRecord(form, '2024-01-15');
      expect(record.date).toBe('2024-01-15');
      expect(record.recordType).toBe('regular');
      expect(record.shift).toBe('day');
      expect(record.punchMode).toBe('duration');
      expect(record.durationHours).toBe(8);
      // 固定模式默认: base_salary_divide, 5000/174 * 1.0 * 8
      expect(record.calculatedEarnings).toBeCloseTo((5000 / 174) * 8, 2);
      expect(record.calculatedHours).toBe(8);

      // 验证records数组已更新
      expect(usePunchStore.getState().records).toHaveLength(1);
    });

    it('时段打卡模式：使用startTime/endTime计算工时', () => {
      const form: PunchFormState = {
        selectedShift: 'day',
        selectedRecordType: 'regular',
        selectedPunchMode: 'timeRange',
        startTime: '08:00',
        endTime: '17:00',
        durationHours: 0, // 将被覆盖
        dayRateAmount: 0,
        previewEarnings: 0,
        previewHours: 0,
      };
      const record = usePunchStore.getState().addRecord(form, '2024-01-15');
      // 08:00-17:00 = 9h
      expect(record.durationHours).toBe(9);
      expect(record.calculatedHours).toBe(9);
    });

    it('日结模式：直接使用dayRateAmount', () => {
      const form: PunchFormState = {
        selectedShift: 'day',
        selectedRecordType: 'dayRate',
        selectedPunchMode: 'duration',
        startTime: '',
        endTime: '',
        durationHours: 8,
        dayRateAmount: 200,
        previewEarnings: 0,
        previewHours: 0,
      };
      const record = usePunchStore.getState().addRecord(form, '2024-01-15');
      expect(record.recordType).toBe('dayRate');
      expect(record.calculatedEarnings).toBe(200);
      expect(record.dayRateAmount).toBe(200);
    });
  });

  describe('deleteRecord', () => {
    it('删除记录后数组减少', () => {
      const form: PunchFormState = {
        selectedShift: 'day',
        selectedRecordType: 'regular',
        selectedPunchMode: 'duration',
        startTime: '',
        endTime: '',
        durationHours: 8,
        dayRateAmount: 0,
        previewEarnings: 0,
        previewHours: 0,
      };
      const record = usePunchStore.getState().addRecord(form, '2024-01-15');
      expect(usePunchStore.getState().records).toHaveLength(1);

      usePunchStore.getState().deleteRecord(record.id);
      expect(usePunchStore.getState().records).toHaveLength(0);
    });

    it('删除不存在的id → 无变化', () => {
      const form: PunchFormState = {
        selectedShift: 'day',
        selectedRecordType: 'regular',
        selectedPunchMode: 'duration',
        startTime: '',
        endTime: '',
        durationHours: 8,
        dayRateAmount: 0,
        previewEarnings: 0,
        previewHours: 0,
      };
      usePunchStore.getState().addRecord(form, '2024-01-15');
      usePunchStore.getState().deleteRecord('nonexistent-id');
      expect(usePunchStore.getState().records).toHaveLength(1);
    });
  });

  describe('getDayRecords', () => {
    it('按日期筛选记录', () => {
      const form1: PunchFormState = {
        selectedShift: 'day',
        selectedRecordType: 'regular',
        selectedPunchMode: 'duration',
        startTime: '',
        endTime: '',
        durationHours: 8,
        dayRateAmount: 0,
        previewEarnings: 0,
        previewHours: 0,
      };
      const form2: PunchFormState = { ...form1 };
      usePunchStore.getState().addRecord(form1, '2024-01-15');
      usePunchStore.getState().addRecord(form2, '2024-01-16');

      const dayRecords = usePunchStore.getState().getDayRecords('2024-01-15');
      expect(dayRecords).toHaveLength(1);
      expect(dayRecords[0].date).toBe('2024-01-15');
    });

    it('无匹配日期返回空数组', () => {
      const form: PunchFormState = {
        selectedShift: 'day',
        selectedRecordType: 'regular',
        selectedPunchMode: 'duration',
        startTime: '',
        endTime: '',
        durationHours: 8,
        dayRateAmount: 0,
        previewEarnings: 0,
        previewHours: 0,
      };
      usePunchStore.getState().addRecord(form, '2024-01-15');
      const dayRecords = usePunchStore.getState().getDayRecords('2024-01-20');
      expect(dayRecords).toHaveLength(0);
    });
  });

  describe('getMonthRecords', () => {
    it('按月份筛选记录', () => {
      const form: PunchFormState = {
        selectedShift: 'day',
        selectedRecordType: 'regular',
        selectedPunchMode: 'duration',
        startTime: '',
        endTime: '',
        durationHours: 8,
        dayRateAmount: 0,
        previewEarnings: 0,
        previewHours: 0,
      };
      usePunchStore.getState().addRecord(form, '2024-01-15');
      usePunchStore.getState().addRecord(form, '2024-01-20');
      usePunchStore.getState().addRecord(form, '2024-02-10');

      const monthRecords = usePunchStore.getState().getMonthRecords('2024-01');
      expect(monthRecords).toHaveLength(2);
    });

    it('无匹配月份返回空数组', () => {
      const form: PunchFormState = {
        selectedShift: 'day',
        selectedRecordType: 'regular',
        selectedPunchMode: 'duration',
        startTime: '',
        endTime: '',
        durationHours: 8,
        dayRateAmount: 0,
        previewEarnings: 0,
        previewHours: 0,
      };
      usePunchStore.getState().addRecord(form, '2024-01-15');
      const monthRecords = usePunchStore.getState().getMonthRecords('2024-03');
      expect(monthRecords).toHaveLength(0);
    });
  });

  describe('setSelectedDate & setSelectedMonth', () => {
    it('设置选中日期', () => {
      usePunchStore.getState().setSelectedDate('2024-02-01');
      expect(usePunchStore.getState().selectedDate).toBe('2024-02-01');
    });

    it('设置选中月份', () => {
      usePunchStore.getState().setSelectedMonth('2024-02');
      expect(usePunchStore.getState().selectedMonth).toBe('2024-02');
    });
  });
});

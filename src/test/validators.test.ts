/** 校验工具测试 - P1 测试 */

import { describe, it, expect } from 'vitest';
import {
  validatePunchForm,
  validateSalarySettings,
} from '../utils/validators';
import type { PunchFormState, SalarySettings } from '../models/types';

// ─── 测试数据工厂 ───

const validPunchFormTimeRange: PunchFormState = {
  selectedShift: 'day',
  selectedRecordType: 'regular',
  selectedPunchMode: 'timeRange',
  startTime: '08:00',
  endTime: '17:00',
  durationHours: 9,
  dayRateAmount: 0,
  previewEarnings: 270,
  previewHours: 9,
};

const validPunchFormDuration: PunchFormState = {
  selectedShift: 'day',
  selectedRecordType: 'regular',
  selectedPunchMode: 'duration',
  startTime: '',
  endTime: '',
  durationHours: 8,
  dayRateAmount: 0,
  previewEarnings: 240,
  previewHours: 8,
};

const validPunchFormDayRate: PunchFormState = {
  selectedShift: 'day',
  selectedRecordType: 'dayRate',
  selectedPunchMode: 'duration',
  startTime: '',
  endTime: '',
  durationHours: 8,
  dayRateAmount: 200,
  previewEarnings: 200,
  previewHours: 8,
};

const validSalarySettings: SalarySettings = {
  baseSalary: 5000,
  monthlyStandardHours: 174,
  calculationRule: 'base_salary_divide',
  fixedHourlyRate: 30,
  regularMultiplier: 1.0,
  overtimeMultiplier: 1.5,
  weekendMultiplier: 2.0,
  holidayMultiplier: 3.0,
};

// ─── validatePunchForm 测试 ───

describe('validatePunchForm', () => {
  describe('正常表单 → 验证通过', () => {
    it('时段打卡模式完整填写 → isValid=true', () => {
      const result = validatePunchForm(validPunchFormTimeRange);
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('时长打卡模式完整填写 → isValid=true', () => {
      const result = validatePunchForm(validPunchFormDuration);
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('日结模式完整填写 → isValid=true', () => {
      const result = validatePunchForm(validPunchFormDayRate);
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });
  });

  describe('必选项缺失 → 验证失败', () => {
    it('未选择班次 → 错误提示', () => {
      const form = { ...validPunchFormDuration, selectedShift: '' as any };
      const result = validatePunchForm(form);
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('请选择班次');
    });

    it('未选择记录类型 → 错误提示', () => {
      const form = { ...validPunchFormDuration, selectedRecordType: '' as any };
      const result = validatePunchForm(form);
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('请选择记录类型');
    });

    it('未选择打卡模式 → 错误提示', () => {
      const form = { ...validPunchFormDuration, selectedPunchMode: '' as any };
      const result = validatePunchForm(form);
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('请选择打卡模式');
    });
  });

  describe('时段打卡模式校验', () => {
    it('开始时间缺失 → 错误提示', () => {
      const form = { ...validPunchFormTimeRange, startTime: '' };
      const result = validatePunchForm(form);
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('请输入开始时间');
    });

    it('结束时间缺失 → 错误提示', () => {
      const form = { ...validPunchFormTimeRange, endTime: '' };
      const result = validatePunchForm(form);
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('请输入结束时间');
    });

    it('开始时间格式不正确 → 错误提示', () => {
      const form = { ...validPunchFormTimeRange, startTime: '8:00' };
      const result = validatePunchForm(form);
      expect(result.isValid).toBe(false);
      expect(result.errors.some(e => e.includes('开始时间格式不正确'))).toBe(true);
    });

    it('结束时间格式不正确 → 错误提示', () => {
      const form = { ...validPunchFormTimeRange, endTime: '25:00' };
      const result = validatePunchForm(form);
      expect(result.isValid).toBe(false);
      expect(result.errors.some(e => e.includes('结束时间格式不正确'))).toBe(true);
    });
  });

  describe('时长打卡模式校验', () => {
    it('时长为0 → 错误提示', () => {
      const form = { ...validPunchFormDuration, durationHours: 0 };
      const result = validatePunchForm(form);
      expect(result.isValid).toBe(false);
      expect(result.errors.some(e => e.includes('有效工时'))).toBe(true);
    });

    it('时长超过24 → 错误提示', () => {
      const form = { ...validPunchFormDuration, durationHours: 25 };
      const result = validatePunchForm(form);
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('单次工时不能超过24小时');
    });
  });

  describe('日结类型校验', () => {
    it('日结金额为0 → 错误提示', () => {
      const form = { ...validPunchFormDayRate, dayRateAmount: 0 };
      const result = validatePunchForm(form);
      expect(result.isValid).toBe(false);
      expect(result.errors.some(e => e.includes('日结金额'))).toBe(true);
    });

    it('日结金额为负 → 错误提示', () => {
      const form = { ...validPunchFormDayRate, dayRateAmount: -100 };
      const result = validatePunchForm(form);
      expect(result.isValid).toBe(false);
      expect(result.errors.some(e => e.includes('日结金额'))).toBe(true);
    });
  });

  describe('预览收入校验', () => {
    it('非日结类型预览收入≤0 → 错误提示', () => {
      const form = { ...validPunchFormDuration, previewEarnings: 0 };
      const result = validatePunchForm(form);
      expect(result.isValid).toBe(false);
      expect(result.errors.some(e => e.includes('计算收入异常'))).toBe(true);
    });
  });
});

// ─── validateSalarySettings 测试 ───

describe('validateSalarySettings', () => {
  describe('正常设置 → 验证通过', () => {
    it('底薪÷174模式完整设置 → isValid=true', () => {
      const result = validateSalarySettings(validSalarySettings);
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('固定时薪模式完整设置 → isValid=true', () => {
      const fixedSettings: SalarySettings = {
        ...validSalarySettings,
        calculationRule: 'fixed_hourly',
      };
      const result = validateSalarySettings(fixedSettings);
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });
  });

  describe('底薪÷174模式校验', () => {
    it('底薪为0 → 错误提示', () => {
      const settings = { ...validSalarySettings, baseSalary: 0 };
      const result = validateSalarySettings(settings);
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('底薪必须大于0');
    });

    it('月标准工时为0 → 错误提示', () => {
      const settings = { ...validSalarySettings, monthlyStandardHours: 0 };
      const result = validateSalarySettings(settings);
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('月标准工时必须大于0');
    });
  });

  describe('固定时薪模式校验', () => {
    it('固定时薪为0 → 错误提示', () => {
      const settings: SalarySettings = {
        ...validSalarySettings,
        calculationRule: 'fixed_hourly',
        fixedHourlyRate: 0,
      };
      const result = validateSalarySettings(settings);
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('固定时薪必须大于0');
    });
  });

  describe('倍率校验', () => {
    it('正班倍率为0 → 错误提示', () => {
      const settings = { ...validSalarySettings, regularMultiplier: 0 };
      const result = validateSalarySettings(settings);
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('正班倍率必须大于0');
    });

    it('加班倍率为0 → 错误提示', () => {
      const settings = { ...validSalarySettings, overtimeMultiplier: 0 };
      const result = validateSalarySettings(settings);
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('加班倍率必须大于0');
    });

    it('周末倍率为0 → 错误提示', () => {
      const settings = { ...validSalarySettings, weekendMultiplier: 0 };
      const result = validateSalarySettings(settings);
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('周末倍率必须大于0');
    });

    it('节假日倍率为0 → 错误提示', () => {
      const settings = { ...validSalarySettings, holidayMultiplier: 0 };
      const result = validateSalarySettings(settings);
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('节假日倍率必须大于0');
    });
  });
});

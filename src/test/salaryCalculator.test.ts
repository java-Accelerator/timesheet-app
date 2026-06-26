/** 薪资计算引擎测试 - P0 最高优先级 */

import { describe, it, expect } from 'vitest';
import {
  calculateRates,
  calculateEarnings,
  splitRegularHours,
  calculateDayRateEarnings,
} from '../services/salaryCalculator';
import type { SalarySettings } from '../models/types';

// ─── 测试数据工厂 ───

const baseSalarySettings: SalarySettings = {
  baseSalary: 5000,
  monthlyStandardHours: 174,
  calculationRule: 'base_salary_divide',
  fixedHourlyRate: 30,
  regularMultiplier: 1.0,
  overtimeMultiplier: 1.5,
  weekendMultiplier: 2.0,
  holidayMultiplier: 3.0,
};

const fixedHourlySettings: SalarySettings = {
  baseSalary: 5000,
  monthlyStandardHours: 174,
  calculationRule: 'fixed_hourly',
  fixedHourlyRate: 30,
  regularMultiplier: 1.0,
  overtimeMultiplier: 1.5,
  weekendMultiplier: 2.0,
  holidayMultiplier: 3.0,
};

// baseSalarySettings 的计算时薪 = 5000/174 ≈ 28.74
const expectedBaseHourlyRate = 5000 / 174;

// ─── calculateRates 测试 ───

describe('calculateRates', () => {
  it('底薪÷标准工时模式：正确计算各倍率时薪', () => {
    const rates = calculateRates(baseSalarySettings);
    expect(rates.hourlyRate).toBeCloseTo(expectedBaseHourlyRate, 2);
    expect(rates.regularRate).toBeCloseTo(expectedBaseHourlyRate * 1.0, 2);
    expect(rates.overtimeRate).toBeCloseTo(expectedBaseHourlyRate * 1.5, 2);
    expect(rates.weekendRate).toBeCloseTo(expectedBaseHourlyRate * 2.0, 2);
    expect(rates.holidayRate).toBeCloseTo(expectedBaseHourlyRate * 3.0, 2);
  });

  it('固定时薪模式：直接使用 fixedHourlyRate 作为基础', () => {
    const rates = calculateRates(fixedHourlySettings);
    expect(rates.hourlyRate).toBe(30);
    expect(rates.regularRate).toBe(30);
    expect(rates.overtimeRate).toBe(45);
    expect(rates.weekendRate).toBe(60);
    expect(rates.holidayRate).toBe(90);
  });

  it('自定义倍率：使用非标准倍率值', () => {
    const customSettings: SalarySettings = {
      ...baseSalarySettings,
      regularMultiplier: 1.2,
      overtimeMultiplier: 2.0,
      weekendMultiplier: 2.5,
      holidayMultiplier: 4.0,
    };
    const rates = calculateRates(customSettings);
    expect(rates.regularRate).toBeCloseTo(expectedBaseHourlyRate * 1.2, 2);
    expect(rates.overtimeRate).toBeCloseTo(expectedBaseHourlyRate * 2.0, 2);
    expect(rates.weekendRate).toBeCloseTo(expectedBaseHourlyRate * 2.5, 2);
    expect(rates.holidayRate).toBeCloseTo(expectedBaseHourlyRate * 4.0, 2);
  });
});

// ─── calculateEarnings 测试 ───

describe('calculateEarnings', () => {
  describe('正班1x计算', () => {
    it('正班8h → 底薪÷174模式', () => {
      const result = calculateEarnings({
        recordType: 'regular',
        hours: 8,
        settings: baseSalarySettings,
      });
      expect(result).toBeCloseTo(expectedBaseHourlyRate * 1.0 * 8, 2);
    });

    it('正班8h → 固定时薪模式', () => {
      const result = calculateEarnings({
        recordType: 'regular',
        hours: 8,
        settings: fixedHourlySettings,
      });
      expect(result).toBe(240); // 30 * 1.0 * 8 = 240
    });
  });

  describe('加班1.5x计算', () => {
    it('加班3h → 底薪÷174模式', () => {
      const result = calculateEarnings({
        recordType: 'overtime',
        hours: 3,
        settings: baseSalarySettings,
      });
      expect(result).toBeCloseTo(expectedBaseHourlyRate * 1.5 * 3, 2);
    });

    it('加班3h → 固定时薪模式', () => {
      const result = calculateEarnings({
        recordType: 'overtime',
        hours: 3,
        settings: fixedHourlySettings,
      });
      expect(result).toBe(135); // 30 * 1.5 * 3 = 135
    });
  });

  describe('周末2x计算', () => {
    it('周末8h → 底薪÷174模式', () => {
      const result = calculateEarnings({
        recordType: 'weekend',
        hours: 8,
        settings: baseSalarySettings,
      });
      expect(result).toBeCloseTo(expectedBaseHourlyRate * 2.0 * 8, 2);
    });

    it('周末8h → 固定时薪模式', () => {
      const result = calculateEarnings({
        recordType: 'weekend',
        hours: 8,
        settings: fixedHourlySettings,
      });
      expect(result).toBe(480); // 30 * 2.0 * 8 = 480
    });
  });

  describe('节假日3x计算', () => {
    it('节假日8h → 底薪÷174模式', () => {
      const result = calculateEarnings({
        recordType: 'holiday',
        hours: 8,
        settings: baseSalarySettings,
      });
      expect(result).toBeCloseTo(expectedBaseHourlyRate * 3.0 * 8, 2);
    });

    it('节假日8h → 固定时薪模式', () => {
      const result = calculateEarnings({
        recordType: 'holiday',
        hours: 8,
        settings: fixedHourlySettings,
      });
      expect(result).toBe(720); // 30 * 3.0 * 8 = 720
    });
  });

  describe('正班超8h自动拆分', () => {
    it('正班10h → 前8h×1x + 后2h×1.5x (底薪÷174)', () => {
      const result = calculateEarnings({
        recordType: 'regular',
        hours: 10,
        settings: baseSalarySettings,
      });
      const regularPart = 8 * expectedBaseHourlyRate * 1.0;
      const overtimePart = 2 * expectedBaseHourlyRate * 1.5;
      expect(result).toBeCloseTo(regularPart + overtimePart, 2);
    });

    it('正班10h → 前8h×1x + 后2h×1.5x (固定时薪)', () => {
      const result = calculateEarnings({
        recordType: 'regular',
        hours: 10,
        settings: fixedHourlySettings,
      });
      // 8 * 30 * 1.0 = 240, 2 * 30 * 1.5 = 90, total = 330
      expect(result).toBe(330);
    });

    it('正班12h → 前8h×1x + 后4h×1.5x (固定时薪)', () => {
      const result = calculateEarnings({
        recordType: 'regular',
        hours: 12,
        settings: fixedHourlySettings,
      });
      // 8 * 30 * 1.0 = 240, 4 * 30 * 1.5 = 180, total = 420
      expect(result).toBe(420);
    });
  });

  describe('日结模式', () => {
    it('dayRate类型 → calculateEarnings返回0', () => {
      const result = calculateEarnings({
        recordType: 'dayRate',
        hours: 8,
        settings: baseSalarySettings,
      });
      expect(result).toBe(0);
    });
  });

  describe('边界情况', () => {
    it('0工时 → 收入为0', () => {
      const result = calculateEarnings({
        recordType: 'regular',
        hours: 0,
        settings: baseSalarySettings,
      });
      expect(result).toBe(0);
    });

    it('0底薪 + 底薪÷174模式 → 时薪为0 → 收入为0', () => {
      const zeroSalarySettings: SalarySettings = {
        ...baseSalarySettings,
        baseSalary: 0,
      };
      const result = calculateEarnings({
        recordType: 'regular',
        hours: 8,
        settings: zeroSalarySettings,
      });
      expect(result).toBe(0);
    });

    it('0固定时薪 + 固定时薪模式 → 收入为0', () => {
      const zeroFixedSettings: SalarySettings = {
        ...fixedHourlySettings,
        fixedHourlyRate: 0,
      };
      const result = calculateEarnings({
        recordType: 'regular',
        hours: 8,
        settings: zeroFixedSettings,
      });
      expect(result).toBe(0);
    });

    it('超大金额 → 结果保留两位小数', () => {
      const bigSettings: SalarySettings = {
        ...fixedHourlySettings,
        fixedHourlyRate: 1000,
      };
      const result = calculateEarnings({
        recordType: 'holiday',
        hours: 24,
        settings: bigSettings,
      });
      // 1000 * 3.0 * 24 = 72000
      expect(result).toBe(72000);
    });

    it('结果保留两位小数（浮点精度）', () => {
      const result = calculateEarnings({
        recordType: 'regular',
        hours: 7.5,
        settings: fixedHourlySettings,
      });
      // 30 * 1.0 * 7.5 = 225.00
      expect(result).toBe(225);
    });
  });
});

// ─── splitRegularHours 测试 ───

describe('splitRegularHours', () => {
  it('正班≤8h → 不拆分，全部算正班', () => {
    const result = splitRegularHours(8, fixedHourlySettings);
    expect(result.regularHours).toBe(8);
    expect(result.overtimeHours).toBe(0);
    expect(result.regularEarnings).toBe(240); // 30 * 1.0 * 8
    expect(result.overtimeEarnings).toBe(0);
    expect(result.totalEarnings).toBe(240);
  });

  it('正班6h → 不拆分', () => {
    const result = splitRegularHours(6, fixedHourlySettings);
    expect(result.regularHours).toBe(6);
    expect(result.overtimeHours).toBe(0);
    expect(result.regularEarnings).toBe(180); // 30 * 1.0 * 6
    expect(result.totalEarnings).toBe(180);
  });

  it('正班10h → 拆分为8h正班+2h加班', () => {
    const result = splitRegularHours(10, fixedHourlySettings);
    expect(result.regularHours).toBe(8);
    expect(result.overtimeHours).toBe(2);
    expect(result.regularEarnings).toBe(240); // 30 * 1.0 * 8
    expect(result.overtimeEarnings).toBe(90);  // 30 * 1.5 * 2
    expect(result.totalEarnings).toBe(330);
  });

  it('正班12h → 拆分为8h正班+4h加班', () => {
    const result = splitRegularHours(12, fixedHourlySettings);
    expect(result.regularHours).toBe(8);
    expect(result.overtimeHours).toBe(4);
    expect(result.regularEarnings).toBe(240); // 30 * 1.0 * 8
    expect(result.overtimeEarnings).toBe(180); // 30 * 1.5 * 4
    expect(result.totalEarnings).toBe(420);
  });

  it('0h → 全部为0', () => {
    const result = splitRegularHours(0, fixedHourlySettings);
    expect(result.regularHours).toBe(0);
    expect(result.overtimeHours).toBe(0);
    expect(result.regularEarnings).toBe(0);
    expect(result.overtimeEarnings).toBe(0);
    expect(result.totalEarnings).toBe(0);
  });

  it('底薪÷174模式拆分', () => {
    const result = splitRegularHours(10, baseSalarySettings);
    expect(result.regularHours).toBe(8);
    expect(result.overtimeHours).toBe(2);
    expect(result.regularEarnings).toBeCloseTo(expectedBaseHourlyRate * 1.0 * 8, 2);
    expect(result.overtimeEarnings).toBeCloseTo(expectedBaseHourlyRate * 1.5 * 2, 2);
  });
});

// ─── calculateDayRateEarnings 测试 ───

describe('calculateDayRateEarnings', () => {
  it('正常日结金额：直接返回', () => {
    expect(calculateDayRateEarnings(200)).toBe(200);
  });

  it('0日结金额', () => {
    expect(calculateDayRateEarnings(0)).toBe(0);
  });

  it('负数日结金额（异常输入，仍原样返回）', () => {
    expect(calculateDayRateEarnings(-50)).toBe(-50);
  });

  it('带小数的日结金额', () => {
    expect(calculateDayRateEarnings(150.5)).toBe(150.5);
  });
});

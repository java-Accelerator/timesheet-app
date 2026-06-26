/** 统计聚合器测试 - P0 核心测试 */

import { describe, it, expect } from 'vitest';
import {
  aggregateMonthlyStats,
  getDayRecords,
  getDayEarnings,
  getDayHours,
} from '../services/statsAggregator';
import type {
  PunchRecord,
  AllowanceDeduction,
  SalarySettings,
} from '../models/types';

// ─── 测试数据工厂 ───

const defaultSettings: SalarySettings = {
  baseSalary: 5000,
  monthlyStandardHours: 174,
  calculationRule: 'fixed_hourly',
  fixedHourlyRate: 30,
  regularMultiplier: 1.0,
  overtimeMultiplier: 1.5,
  weekendMultiplier: 2.0,
  holidayMultiplier: 3.0,
};

function createRecord(overrides: Partial<PunchRecord>): PunchRecord {
  return {
    id: 'test-id-1',
    date: '2024-01-15',
    shift: 'day',
    recordType: 'regular',
    punchMode: 'duration',
    startTime: '08:00',
    endTime: '17:00',
    durationHours: 9,
    dayRateAmount: 0,
    calculatedEarnings: 270,
    calculatedHours: 9,
    createdAt: '2024-01-15T08:00:00Z',
    ...overrides,
  };
}

function createAllowanceDeduction(overrides: Partial<AllowanceDeduction>): AllowanceDeduction {
  return {
    id: 'ad-id-1',
    name: '餐补',
    amount: 200,
    date: '2024-01-15',
    type: 'allowance',
    ...overrides,
  };
}

// ─── aggregateMonthlyStats 测试 ───

describe('aggregateMonthlyStats', () => {
  describe('空记录月份返回零值', () => {
    it('无记录、无补贴扣款 → 所有值为0', () => {
      const stats = aggregateMonthlyStats([], [], defaultSettings, '2024-01');
      expect(stats.monthKey).toBe('2024-01');
      expect(stats.totalEarnings).toBe(0);
      expect(stats.netEarnings).toBe(0);
      expect(stats.regular.days).toBe(0);
      expect(stats.regular.hours).toBe(0);
      expect(stats.regular.earnings).toBe(0);
      expect(stats.overtime.days).toBe(0);
      expect(stats.overtime.hours).toBe(0);
      expect(stats.overtime.earnings).toBe(0);
      expect(stats.weekend.days).toBe(0);
      expect(stats.weekend.hours).toBe(0);
      expect(stats.weekend.earnings).toBe(0);
      expect(stats.holiday.days).toBe(0);
      expect(stats.holiday.hours).toBe(0);
      expect(stats.holiday.earnings).toBe(0);
      expect(stats.dayRate.days).toBe(0);
      expect(stats.dayRate.hours).toBe(0);
      expect(stats.dayRate.earnings).toBe(0);
      expect(stats.allowances).toBe(0);
      expect(stats.deductions).toBe(0);
    });
  });

  describe('单条记录聚合', () => {
    it('单条正班记录 → 正班分类统计正确', () => {
      const record = createRecord({
        recordType: 'regular',
        calculatedHours: 9,
        calculatedEarnings: 270,
        date: '2024-01-15',
      });
      const stats = aggregateMonthlyStats([record], [], defaultSettings, '2024-01');
      expect(stats.regular.days).toBe(1);
      expect(stats.regular.hours).toBe(9);
      expect(stats.regular.earnings).toBe(270);
      expect(stats.totalEarnings).toBe(270);
      expect(stats.netEarnings).toBe(270);
    });

    it('单条加班记录 → 加班分类统计正确', () => {
      const record = createRecord({
        recordType: 'overtime',
        calculatedHours: 3,
        calculatedEarnings: 135,
        date: '2024-01-15',
      });
      const stats = aggregateMonthlyStats([record], [], defaultSettings, '2024-01');
      expect(stats.overtime.days).toBe(1);
      expect(stats.overtime.hours).toBe(3);
      expect(stats.overtime.earnings).toBe(135);
      expect(stats.totalEarnings).toBe(135);
    });

    it('单条日结记录 → 日结分类统计正确', () => {
      const record = createRecord({
        recordType: 'dayRate',
        calculatedHours: 8,
        calculatedEarnings: 200,
        dayRateAmount: 200,
        date: '2024-01-15',
      });
      const stats = aggregateMonthlyStats([record], [], defaultSettings, '2024-01');
      expect(stats.dayRate.days).toBe(1);
      expect(stats.dayRate.hours).toBe(8);
      expect(stats.dayRate.earnings).toBe(200);
    });
  });

  describe('多条不同类型记录聚合', () => {
    it('正班+加班+周末 → 各分类独立统计', () => {
      const records: PunchRecord[] = [
        createRecord({
          recordType: 'regular',
          calculatedHours: 8,
          calculatedEarnings: 240,
          date: '2024-01-10',
        }),
        createRecord({
          id: 'test-id-2',
          recordType: 'overtime',
          calculatedHours: 3,
          calculatedEarnings: 135,
          date: '2024-01-11',
        }),
        createRecord({
          id: 'test-id-3',
          recordType: 'weekend',
          calculatedHours: 8,
          calculatedEarnings: 480,
          date: '2024-01-13',
        }),
      ];
      const stats = aggregateMonthlyStats(records, [], defaultSettings, '2024-01');
      expect(stats.regular.days).toBe(1);
      expect(stats.regular.hours).toBe(8);
      expect(stats.regular.earnings).toBe(240);
      expect(stats.overtime.days).toBe(1);
      expect(stats.overtime.hours).toBe(3);
      expect(stats.overtime.earnings).toBe(135);
      expect(stats.weekend.days).toBe(1);
      expect(stats.weekend.hours).toBe(8);
      expect(stats.weekend.earnings).toBe(480);
      expect(stats.totalEarnings).toBe(855); // 240 + 135 + 480
    });

    it('只聚合指定月份的记录（过滤非当月数据）', () => {
      const records: PunchRecord[] = [
        createRecord({
          recordType: 'regular',
          calculatedHours: 8,
          calculatedEarnings: 240,
          date: '2024-01-15',
        }),
        createRecord({
          id: 'test-id-2',
          recordType: 'regular',
          calculatedHours: 8,
          calculatedEarnings: 240,
          date: '2024-02-15', // 不同月份
        }),
      ];
      const stats = aggregateMonthlyStats(records, [], defaultSettings, '2024-01');
      expect(stats.regular.days).toBe(1);
      expect(stats.regular.earnings).toBe(240);
      expect(stats.totalEarnings).toBe(240);
    });
  });

  describe('补贴扣款计算', () => {
    it('有补贴无扣款 → netEarnings = totalEarnings + allowances', () => {
      const record = createRecord({
        calculatedEarnings: 270,
        calculatedHours: 9,
        date: '2024-01-15',
      });
      const allowance = createAllowanceDeduction({
        amount: 200,
        type: 'allowance',
        date: '2024-01-10',
      });
      const stats = aggregateMonthlyStats([record], [allowance], defaultSettings, '2024-01');
      expect(stats.allowances).toBe(200);
      expect(stats.deductions).toBe(0);
      expect(stats.netEarnings).toBe(470); // 270 + 200
    });

    it('有扣款无补贴 → netEarnings = totalEarnings - deductions', () => {
      const record = createRecord({
        calculatedEarnings: 270,
        calculatedHours: 9,
        date: '2024-01-15',
      });
      const deduction = createAllowanceDeduction({
        name: '迟到扣款',
        amount: 50,
        type: 'deduction',
        date: '2024-01-10',
      });
      const stats = aggregateMonthlyStats([record], [deduction], defaultSettings, '2024-01');
      expect(stats.allowances).toBe(0);
      expect(stats.deductions).toBe(50);
      expect(stats.netEarnings).toBe(220); // 270 - 50
    });

    it('补贴+扣款 → netEarnings = totalEarnings + allowances - deductions', () => {
      const record = createRecord({
        calculatedEarnings: 270,
        calculatedHours: 9,
        date: '2024-01-15',
      });
      const allowance = createAllowanceDeduction({
        amount: 200,
        type: 'allowance',
        date: '2024-01-10',
      });
      const deduction = createAllowanceDeduction({
        id: 'ad-id-2',
        name: '迟到扣款',
        amount: 50,
        type: 'deduction',
        date: '2024-01-12',
      });
      const stats = aggregateMonthlyStats([record], [allowance, deduction], defaultSettings, '2024-01');
      expect(stats.allowances).toBe(200);
      expect(stats.deductions).toBe(50);
      expect(stats.netEarnings).toBe(420); // 270 + 200 - 50
    });

    it('非当月补贴扣款应被过滤', () => {
      const record = createRecord({
        calculatedEarnings: 270,
        date: '2024-01-15',
      });
      const allowance = createAllowanceDeduction({
        amount: 200,
        type: 'allowance',
        date: '2024-02-10', // 不同月份
      });
      const stats = aggregateMonthlyStats([record], [allowance], defaultSettings, '2024-01');
      expect(stats.allowances).toBe(0);
      expect(stats.netEarnings).toBe(270);
    });
  });
});

// ─── getDayRecords 测试 ───

describe('getDayRecords', () => {
  it('返回指定日期的记录', () => {
    const records = [
      createRecord({ date: '2024-01-15' }),
      createRecord({ id: 'r2', date: '2024-01-16' }),
    ];
    const result = getDayRecords(records, '2024-01-15');
    expect(result).toHaveLength(1);
    expect(result[0].date).toBe('2024-01-15');
  });

  it('无匹配记录返回空数组', () => {
    const records = [createRecord({ date: '2024-01-15' })];
    const result = getDayRecords(records, '2024-01-20');
    expect(result).toHaveLength(0);
  });
});

// ─── getDayEarnings 测试 ───

describe('getDayEarnings', () => {
  it('计算指定日期的总收入', () => {
    const records = [
      createRecord({ date: '2024-01-15', calculatedEarnings: 240 }),
      createRecord({ id: 'r2', date: '2024-01-15', calculatedEarnings: 135 }),
      createRecord({ id: 'r3', date: '2024-01-16', calculatedEarnings: 300 }),
    ];
    const result = getDayEarnings(records, '2024-01-15');
    expect(result).toBe(375); // 240 + 135
  });

  it('无匹配记录返回0', () => {
    const records = [createRecord({ date: '2024-01-15', calculatedEarnings: 240 })];
    const result = getDayEarnings(records, '2024-01-20');
    expect(result).toBe(0);
  });
});

// ─── getDayHours 测试 ───

describe('getDayHours', () => {
  it('计算指定日期的总工时', () => {
    const records = [
      createRecord({ date: '2024-01-15', calculatedHours: 8 }),
      createRecord({ id: 'r2', date: '2024-01-15', calculatedHours: 3 }),
    ];
    const result = getDayHours(records, '2024-01-15');
    expect(result).toBe(11); // 8 + 3
  });

  it('无匹配记录返回0', () => {
    const records = [createRecord({ date: '2024-01-15' })];
    const result = getDayHours(records, '2024-01-20');
    expect(result).toBe(0);
  });
});

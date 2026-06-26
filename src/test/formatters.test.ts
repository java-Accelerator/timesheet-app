/** 格式化工具测试 - P1 测试 */

import { describe, it, expect } from 'vitest';
import {
  formatMoney,
  formatMoneyHighlight,
  formatHours,
  formatDate,
  formatMonthKey,
  formatDateChinese,
  formatMonthKeyChinese,
  formatDays,
} from '../utils/formatters';

// ─── formatMoney 测试 ───

describe('formatMoney', () => {
  it('0 → "¥0.00"', () => {
    expect(formatMoney(0)).toBe('¥0.00');
  });

  it('正整数 → "¥240.00"', () => {
    expect(formatMoney(240)).toBe('¥240.00');
  });

  it('小数 → "¥150.50"', () => {
    expect(formatMoney(150.5)).toBe('¥150.50');
  });

  it('负数 → "-¥50.00"', () => {
    expect(formatMoney(-50)).toBe('-¥50.00');
  });

  it('负数小数 → "-¥50.30"', () => {
    expect(formatMoney(-50.3)).toBe('-¥50.30');
  });

  it('大金额 → "¥10000.00"', () => {
    expect(formatMoney(10000)).toBe('¥10000.00');
  });
});

// ─── formatMoneyHighlight 测试 ───

describe('formatMoneyHighlight', () => {
  it('0 → "¥0"', () => {
    expect(formatMoneyHighlight(0)).toBe('¥0');
  });

  it('整数 → "¥240"', () => {
    expect(formatMoneyHighlight(240)).toBe('¥240');
  });

  it('小数 → "¥150.50"', () => {
    expect(formatMoneyHighlight(150.5)).toBe('¥150.50');
  });

  it('负数整数 → "-¥50"', () => {
    expect(formatMoneyHighlight(-50)).toBe('-¥50');
  });

  it('负数小数 → "-¥50.30"', () => {
    expect(formatMoneyHighlight(-50.3)).toBe('-¥50.30');
  });
});

// ─── formatHours 测试 ───

describe('formatHours (formatters)', () => {
  it('0 → "0h"', () => {
    expect(formatHours(0)).toBe('0h');
  });

  it('整数 → "8h"', () => {
    expect(formatHours(8)).toBe('8h');
  });

  it('小数 → "8.5h"', () => {
    expect(formatHours(8.5)).toBe('8.5h');
  });

  it('1h → "1h"', () => {
    expect(formatHours(1)).toBe('1h');
  });
});

// ─── formatDate 测试 ───

describe('formatDate', () => {
  it('字符串直接返回', () => {
    expect(formatDate('2024-01-15')).toBe('2024-01-15');
  });

  it('Date对象 → YYYY-MM-DD', () => {
    const date = new Date(2024, 0, 15);
    expect(formatDate(date)).toBe('2024-01-15');
  });
});

// ─── formatMonthKey 测试 ───

describe('formatMonthKey', () => {
  it('字符串截取前7位', () => {
    expect(formatMonthKey('2024-01-15')).toBe('2024-01');
  });

  it('已经是月份键 → 直接返回', () => {
    expect(formatMonthKey('2024-01')).toBe('2024-01');
  });

  it('Date对象 → YYYY-MM', () => {
    const date = new Date(2024, 0, 15);
    expect(formatMonthKey(date)).toBe('2024-01');
  });
});

// ─── formatDateChinese 测试 ───

describe('formatDateChinese', () => {
  it('2024-01-15 → "1月15日"', () => {
    expect(formatDateChinese('2024-01-15')).toBe('1月15日');
  });

  it('2024-12-25 → "12月25日"', () => {
    expect(formatDateChinese('2024-12-25')).toBe('12月25日');
  });
});

// ─── formatMonthKeyChinese 测试 ───

describe('formatMonthKeyChinese', () => {
  it('2024-01 → "2024年1月"', () => {
    expect(formatMonthKeyChinese('2024-01')).toBe('2024年1月');
  });

  it('2024-12 → "2024年12月"', () => {
    expect(formatMonthKeyChinese('2024-12')).toBe('2024年12月');
  });
});

// ─── formatDays 测试 ───

describe('formatDays', () => {
  it('0 → "0天"', () => {
    expect(formatDays(0)).toBe('0天');
  });

  it('5 → "5天"', () => {
    expect(formatDays(5)).toBe('5天');
  });
});

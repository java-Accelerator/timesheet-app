/** 月度统计聚合器 - 纯函数 */

import type {
  PunchRecord,
  MonthlyStats,
  CategoryStats,
  AllowanceDeduction,
  SalarySettings,
} from '../models/types';

/** 创建空的分类统计 */
function emptyCategoryStats(): CategoryStats {
  return { days: 0, hours: 0, earnings: 0 };
}

/** 创建空的月度统计 */
function emptyMonthlyStats(monthKey: string): MonthlyStats {
  return {
    monthKey,
    totalEarnings: 0,
    netEarnings: 0,
    regular: emptyCategoryStats(),
    overtime: emptyCategoryStats(),
    weekend: emptyCategoryStats(),
    holiday: emptyCategoryStats(),
    dayRate: emptyCategoryStats(),
    allowances: 0,
    deductions: 0,
  };
}

/**
 * 聚合月度统计数据
 * 从打卡记录和补贴/扣款条目中计算月度汇总
 */
export function aggregateMonthlyStats(
  records: PunchRecord[],
  allowancesDeductions: AllowanceDeduction[],
  _settings: SalarySettings,
  monthKey: string
): MonthlyStats {
  // 过滤当月记录
  const monthRecords = records.filter((r) => r.date.startsWith(monthKey));
  const monthAD = allowancesDeductions.filter((ad) => ad.date.startsWith(monthKey));

  const stats = emptyMonthlyStats(monthKey);

  // 按类型聚合打卡记录
  for (const record of monthRecords) {
    const category = stats[record.recordType] as CategoryStats;
    category.hours += record.calculatedHours;
    category.earnings += record.calculatedEarnings;
    category.days += 1;
  }

  // 处理正班超过8h的拆分：正班工时中有加班部分
  // 注意：calculateEarnings 已经在保存时做了拆分计算
  // 这里直接使用 calculatedEarnings 和 calculatedHours 即可

  // 计算总收入
  stats.totalEarnings = Math.round(
    (stats.regular.earnings +
      stats.overtime.earnings +
      stats.weekend.earnings +
      stats.holiday.earnings +
      stats.dayRate.earnings) * 100
  ) / 100;

  // 计算补贴和扣款
  let totalAllowances = 0;
  let totalDeductions = 0;
  for (const ad of monthAD) {
    if (ad.type === 'allowance') {
      totalAllowances += ad.amount;
    } else {
      totalDeductions += ad.amount;
    }
  }
  stats.allowances = Math.round(totalAllowances * 100) / 100;
  stats.deductions = Math.round(totalDeductions * 100) / 100;

  // 净收入 = 总收入 + 补贴 - 扣款
  stats.netEarnings = Math.round(
    (stats.totalEarnings + stats.allowances - stats.deductions) * 100
  ) / 100;

  // 各分类保留两位小数
  for (const key of ['regular', 'overtime', 'weekend', 'holiday', 'dayRate'] as const) {
    stats[key].hours = Math.round(stats[key].hours * 100) / 100;
    stats[key].earnings = Math.round(stats[key].earnings * 100) / 100;
  }

  return stats;
}

/**
 * 获取某日的所有打卡记录
 */
export function getDayRecords(records: PunchRecord[], date: string): PunchRecord[] {
  return records.filter((r) => r.date === date);
}

/**
 * 获取某日的总收入
 */
export function getDayEarnings(records: PunchRecord[], date: string): number {
  const dayRecords = getDayRecords(records, date);
  return Math.round(dayRecords.reduce((sum, r) => sum + r.calculatedEarnings, 0) * 100) / 100;
}

/**
 * 获取某日的总工时
 */
export function getDayHours(records: PunchRecord[], date: string): number {
  const dayRecords = getDayRecords(records, date);
  return Math.round(dayRecords.reduce((sum, r) => sum + r.calculatedHours, 0) * 100) / 100;
}

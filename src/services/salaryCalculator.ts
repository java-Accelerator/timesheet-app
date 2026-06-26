/** 薪资计算引擎 - 纯函数，独立于 React 状态 */

import type { RecordType, SalarySettings, CalculatedRates } from '../models/types';
import {
  MULTIPLIER_REGULAR,
  REGULAR_HOURS_THRESHOLD,
} from '../utils/constants';

/** 计算各倍率时薪 */
export function calculateRates(settings: SalarySettings): CalculatedRates {
  let hourlyRate: number;

  if (settings.calculationRule === 'fixed_hourly') {
    hourlyRate = settings.fixedHourlyRate;
  } else {
    // base_salary_divide: 底薪 / 月标准工时
    hourlyRate = settings.baseSalary / settings.monthlyStandardHours;
  }

  return {
    hourlyRate,
    regularRate: hourlyRate * settings.regularMultiplier,
    overtimeRate: hourlyRate * settings.overtimeMultiplier,
    weekendRate: hourlyRate * settings.weekendMultiplier,
    holidayRate: hourlyRate * settings.holidayMultiplier,
  };
}

/** 获取记录类型对应的倍率 */
function getMultiplier(recordType: RecordType, settings: SalarySettings): number {
  switch (recordType) {
    case 'regular':
      return settings.regularMultiplier;
    case 'overtime':
      return settings.overtimeMultiplier;
    case 'weekend':
      return settings.weekendMultiplier;
    case 'holiday':
      return settings.holidayMultiplier;
    case 'dayRate':
      return 0; // dayRate 不走倍率计算
    default:
      return MULTIPLIER_REGULAR;
  }
}

/**
 * 计算打卡收入
 * - 若 recordType === 'dayRate' → 不适用此函数，应直接使用 dayRateAmount
 * - 正班工时 > 8h 时，前8h按1x，超出按1.5x自动拆分
 * - 其他类型直接按倍率计算
 */
export interface CalculateEarningsParams {
  recordType: RecordType;
  hours: number;
  settings: SalarySettings;
}

export function calculateEarnings(params: CalculateEarningsParams): number {
  const { recordType, hours, settings } = params;

  // dayRate 不走此函数
  if (recordType === 'dayRate') {
    return 0;
  }

  // 计算基础时薪
  let hourlyRate: number;
  if (settings.calculationRule === 'fixed_hourly') {
    hourlyRate = settings.fixedHourlyRate;
  } else {
    hourlyRate = settings.baseSalary / settings.monthlyStandardHours;
  }

  // 正班且超过8小时 → 自动拆分：前8h按1x，超出按1.5x
  if (recordType === 'regular' && hours > REGULAR_HOURS_THRESHOLD) {
    const regularPart = REGULAR_HOURS_THRESHOLD * hourlyRate * settings.regularMultiplier;
    const overtimePart = (hours - REGULAR_HOURS_THRESHOLD) * hourlyRate * settings.overtimeMultiplier;
    return Math.round((regularPart + overtimePart) * 100) / 100;
  }

  // 其他类型直接按倍率计算
  const multiplier = getMultiplier(recordType, settings);
  const result = hourlyRate * multiplier * hours;
  return Math.round(result * 100) / 100;
}

/**
 * 计算正班拆分后的工时明细
 * 当正班工时 > 8h 时，返回拆分后的各部分工时和收入
 */
export interface SplitRegularHoursResult {
  regularHours: number;
  regularEarnings: number;
  overtimeHours: number;
  overtimeEarnings: number;
  totalEarnings: number;
}

export function splitRegularHours(
  hours: number,
  settings: SalarySettings
): SplitRegularHoursResult {
  let hourlyRate: number;
  if (settings.calculationRule === 'fixed_hourly') {
    hourlyRate = settings.fixedHourlyRate;
  } else {
    hourlyRate = settings.baseSalary / settings.monthlyStandardHours;
  }

  if (hours <= REGULAR_HOURS_THRESHOLD) {
    const earnings = Math.round(hourlyRate * settings.regularMultiplier * hours * 100) / 100;
    return {
      regularHours: hours,
      regularEarnings: earnings,
      overtimeHours: 0,
      overtimeEarnings: 0,
      totalEarnings: earnings,
    };
  }

  const regularHours = REGULAR_HOURS_THRESHOLD;
  const overtimeHours = hours - REGULAR_HOURS_THRESHOLD;
  const regularEarnings = Math.round(hourlyRate * settings.regularMultiplier * regularHours * 100) / 100;
  const overtimeEarnings = Math.round(hourlyRate * settings.overtimeMultiplier * overtimeHours * 100) / 100;

  return {
    regularHours,
    regularEarnings,
    overtimeHours,
    overtimeEarnings,
    totalEarnings: Math.round((regularEarnings + overtimeEarnings) * 100) / 100,
  };
}

/** 计算日结收入（直接使用 dayRateAmount） */
export function calculateDayRateEarnings(dayRateAmount: number): number {
  return dayRateAmount;
}

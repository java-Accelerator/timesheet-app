/** 时间计算工具 - 纯函数 */

import { parse, differenceInMinutes, format, addMinutes } from 'date-fns';

/**
 * 计算两个时间点之间的工时（小时）
 * 支持跨天计算（如夜班 22:00-06:00）
 */
export function calculateDurationHours(startTime: string, endTime: string): number {
  if (!startTime || !endTime) return 0;

  // 使用 date-fns parse，参考日期为今天
  const refDate = new Date(2024, 0, 1); // 固定参考日期避免时区问题
  const start = parse(startTime, 'HH:mm', refDate);
  const end = parse(endTime, 'HH:mm', refDate);

  // 如果结束时间 < 开始时间，说明跨天（如夜班）
  let minutes: number;
  if (end <= start) {
    // 跨天：结束时间加上24小时
    const endNextDay = addMinutes(end, 24 * 60);
    minutes = differenceInMinutes(endNextDay, start);
  } else {
    minutes = differenceInMinutes(end, start);
  }

  // 转换为小时，保留两位小数
  const hours = minutes / 60;
  return Math.round(hours * 100) / 100;
}

/**
 * 验证时间格式是否为 HH:mm (24h)
 */
export function isValidTimeFormat(time: string): boolean {
  if (!time) return false;
  const regex = /^([01]\d|2[0-3]):([0-5]\d)$/;
  return regex.test(time);
}

/**
 * 获取当前时间的 HH:mm 格式
 */
export function getCurrentTime(): string {
  return format(new Date(), 'HH:mm');
}

/**
 * 获取当前日期的 YYYY-MM-DD 格式
 */
export function getCurrentDate(): string {
  return format(new Date(), 'yyyy-MM-dd');
}

/**
 * 获取当前月份的 YYYY-MM 格式
 */
export function getCurrentMonthKey(): string {
  return format(new Date(), 'yyyy-MM');
}

/**
 * 根据开始时间和时长计算结束时间
 */
export function calculateEndTime(startTime: string, durationHours: number): string {
  if (!startTime || durationHours <= 0) return '';

  const refDate = new Date(2024, 0, 1);
  const start = parse(startTime, 'HH:mm', refDate);
  const minutes = Math.round(durationHours * 60);
  const end = addMinutes(start, minutes);

  // 如果超过24小时，取模
  const endHours = end.getHours();
  const endMinutes = end.getMinutes();
  return format(new Date(2024, 0, 1, endHours, endMinutes), 'HH:mm');
}

/**
 * 格式化工时显示
 */
export function formatHours(hours: number): string {
  if (hours === 0) return '0h';
  return `${hours.toFixed(1)}h`;
}

/**
 * 格式化金额显示
 */
export function formatMoney(amount: number): string {
  return `¥${amount.toFixed(2)}`;
}

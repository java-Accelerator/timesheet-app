/** 格式化工具 */

import { format, parseISO } from 'date-fns';
import { DATE_FORMAT, MONTH_KEY_FORMAT } from '../utils/constants';

/** 格式化金额：¥xxx.xx */
export function formatMoney(amount: number): string {
  if (amount === 0) return '¥0.00';
  const sign = amount < 0 ? '-' : '';
  return `${sign}¥${Math.abs(amount).toFixed(2)}`;
}

/** 格式化金额（大字醒目版）：¥xxx.xx */
export function formatMoneyHighlight(amount: number): string {
  if (amount === 0) return '¥0';
  const sign = amount < 0 ? '-' : '';
  const abs = Math.abs(amount);
  // 整数直接显示，非整数保留两位
  const display = abs % 1 === 0 ? abs.toFixed(0) : abs.toFixed(2);
  return `${sign}¥${display}`;
}

/** 格式化工时：x.xh */
export function formatHours(hours: number): string {
  if (hours === 0) return '0h';
  // 整数显示如 "8h"，非整数显示如 "8.5h"
  if (hours % 1 === 0) return `${hours}h`;
  return `${hours.toFixed(1)}h`;
}

/** 格式化日期：YYYY-MM-DD */
export function formatDate(date: string | Date): string {
  if (typeof date === 'string') return date;
  return format(date, DATE_FORMAT);
}

/** 格式化月键：YYYY-MM */
export function formatMonthKey(date: string | Date): string {
  if (typeof date === 'string') return date.substring(0, 7);
  return format(date, MONTH_KEY_FORMAT);
}

/** 格式化时间：HH:mm */
export function formatTime(time: string): string {
  return time;
}

/** 格式化日期为中文显示：x月x日 */
export function formatDateChinese(dateStr: string): string {
  const date = parseISO(dateStr);
  return `${date.getMonth() + 1}月${date.getDate()}日`;
}

/** 格式化月键为中文：xxxx年x月 */
export function formatMonthKeyChinese(monthKey: string): string {
  const [year, month] = monthKey.split('-');
  return `${year}年${parseInt(month)}月`;
}

/** 格式化天数：x天 */
export function formatDays(days: number): string {
  return `${days}天`;
}

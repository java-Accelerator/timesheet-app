/** 工时记录APP - 常量定义 */

import type { ShiftKey, ShiftConfig } from '../models/types';

/** 默认底薪（元） */
export const DEFAULT_BASE_SALARY = 5000;

/** 月标准工时（小时） */
export const DEFAULT_MONTHLY_STANDARD_HOURS = 174;

/** 默认计算规则 */
export const DEFAULT_CALCULATION_RULE = 'base_salary_divide' as const;

/** 默认固定时薪（元/小时） */
export const DEFAULT_FIXED_HOURLY_RATE = 30;

/** 倍率常量 */
export const MULTIPLIER_REGULAR = 1.0;
export const MULTIPLIER_OVERTIME = 1.5;
export const MULTIPLIER_WEEKEND = 2.0;
export const MULTIPLIER_HOLIDAY = 3.0;

/** 正班工时阈值（超出此值自动拆分为加班） */
export const REGULAR_HOURS_THRESHOLD = 8;

/** localStorage 键名 */
export const STORAGE_KEY_PUNCH_RECORDS = 'punch-records';
export const STORAGE_KEY_SALARY_SETTINGS = 'salary-settings';
export const STORAGE_KEY_LAST_SHIFT = 'last-selected-shift';

/** 日期格式 */
export const DATE_FORMAT = 'yyyy-MM-dd';
export const MONTH_KEY_FORMAT = 'yyyy-MM';
export const TIME_FORMAT = 'HH:mm';

/** 班次配置 */
export const SHIFT_CONFIGS: Record<ShiftKey, ShiftConfig> = {
  day: {
    key: 'day',
    label: '白班',
    icon: '☀️',
    color: '#1976d2',
    defaultStartTime: '08:00',
    defaultEndTime: '17:00',
  },
  early: {
    key: 'early',
    label: '早班',
    icon: '🌅',
    color: '#43a047',
    defaultStartTime: '06:00',
    defaultEndTime: '14:00',
  },
  mid: {
    key: 'mid',
    label: '中班',
    icon: '🌤️',
    color: '#ff9800',
    defaultStartTime: '12:00',
    defaultEndTime: '20:00',
  },
  night: {
    key: 'night',
    label: '夜班',
    icon: '🌙',
    color: '#7b1fa2',
    defaultStartTime: '20:00',
    defaultEndTime: '06:00',
  },
};

/** 班次选项列表 */
export const SHIFT_OPTIONS: ShiftConfig[] = Object.values(SHIFT_CONFIGS);

/** 记录类型标签映射 */
export const RECORD_TYPE_LABELS: Record<string, string> = {
  regular: '正班',
  overtime: '加班',
  weekend: '周末',
  holiday: '节假日',
  dayRate: '日结',
};

/** 打卡模式标签 */
export const PUNCH_MODE_LABELS: Record<string, string> = {
  timeRange: '时段打卡',
  duration: '时长打卡',
};

/** 计算规则标签 */
export const CALCULATION_RULE_LABELS: Record<string, string> = {
  base_salary_divide: '底薪÷标准工时',
  fixed_hourly: '固定时薪',
};

/** Tab 配置 */
export const TAB_ITEMS = [
  { key: 'record', label: '记录', icon: 'CalendarMonth' },
  { key: 'stats', label: '统计', icon: 'Assessment' },
  { key: 'goal', label: '目标', icon: 'Flag' },
  { key: 'settings', label: '我的', icon: 'Person' },
] as const;

/** 月度统计分类顺序 */
export const CATEGORY_ORDER = ['regular', 'overtime', 'weekend', 'holiday', 'dayRate'] as const;

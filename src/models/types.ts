/** 工时记录APP - 核心类型定义 */

/** 班次键值 */
export type ShiftKey = 'day' | 'early' | 'mid' | 'night';

/** 记录类型 */
export type RecordType = 'regular' | 'overtime' | 'weekend' | 'holiday' | 'dayRate';

/** 打卡模式 */
export type PunchMode = 'timeRange' | 'duration';

/** 计算规则 */
export type CalculationRule = 'base_salary_divide' | 'fixed_hourly';

/** 补贴/扣款类型 */
export type AllowanceDeductionType = 'allowance' | 'deduction';

/** 薪资设置 */
export interface SalarySettings {
  baseSalary: number;
  monthlyStandardHours: number;
  calculationRule: CalculationRule;
  fixedHourlyRate: number;
  regularMultiplier: number;
  overtimeMultiplier: number;
  weekendMultiplier: number;
  holidayMultiplier: number;
}

/** 打卡记录 */
export interface PunchRecord {
  id: string;
  date: string;           // YYYY-MM-DD
  shift: ShiftKey;
  recordType: RecordType;
  punchMode: PunchMode;
  startTime: string;      // HH:mm (24h)
  endTime: string;        // HH:mm (24h)
  durationHours: number;
  dayRateAmount: number;
  calculatedEarnings: number;
  calculatedHours: number;
  createdAt: string;      // ISO datetime
}

/** 班次配置 */
export interface ShiftConfig {
  key: ShiftKey;
  label: string;
  icon: string;
  color: string;
  defaultStartTime: string;
  defaultEndTime: string;
}

/** 月度统计 */
export interface MonthlyStats {
  monthKey: string;       // YYYY-MM
  totalEarnings: number;
  netEarnings: number;
  regular: CategoryStats;
  overtime: CategoryStats;
  weekend: CategoryStats;
  holiday: CategoryStats;
  dayRate: CategoryStats;
  allowances: number;
  deductions: number;
}

/** 分类统计 */
export interface CategoryStats {
  days: number;
  hours: number;
  earnings: number;
}

/** 补贴/扣款条目 */
export interface AllowanceDeduction {
  id: string;
  name: string;
  amount: number;
  date: string;           // YYYY-MM-DD
  type: AllowanceDeductionType;
}

/** 计算后的各倍率时薪 */
export interface CalculatedRates {
  hourlyRate: number;
  regularRate: number;
  overtimeRate: number;
  weekendRate: number;
  holidayRate: number;
}

/** 日历单元格数据 */
export interface DayCellData {
  date: string;           // YYYY-MM-DD
  shiftLabel: string;
  shiftIcon: string;
  totalHours: number;
  totalEarnings: number;
  records: PunchRecord[];
  hasPunch: boolean;
}

/** 打卡表单状态 */
export interface PunchFormState {
  selectedShift: ShiftKey;
  selectedRecordType: RecordType;
  selectedPunchMode: PunchMode;
  startTime: string;
  endTime: string;
  durationHours: number;
  dayRateAmount: number;
  previewEarnings: number;
  previewHours: number;
}

/** Tab 页面键值 */
export type TabKey = 'record' | 'stats' | 'goal' | 'settings';

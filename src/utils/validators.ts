/** 校验工具 */

import type { PunchFormState, SalarySettings } from '../models/types';
import { isValidTimeFormat } from '../services/timeCalculator';

/** 校验打卡表单 */
export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

export function validatePunchForm(form: PunchFormState): ValidationResult {
  const errors: string[] = [];

  // 班次必选
  if (!form.selectedShift) {
    errors.push('请选择班次');
  }

  // 记录类型必选
  if (!form.selectedRecordType) {
    errors.push('请选择记录类型');
  }

  // 打卡模式必选
  if (!form.selectedPunchMode) {
    errors.push('请选择打卡模式');
  }

  // 时段打卡模式：开始和结束时间必填
  if (form.selectedPunchMode === 'timeRange') {
    if (!form.startTime) {
      errors.push('请输入开始时间');
    } else if (!isValidTimeFormat(form.startTime)) {
      errors.push('开始时间格式不正确（HH:mm）');
    }

    if (!form.endTime) {
      errors.push('请输入结束时间');
    } else if (!isValidTimeFormat(form.endTime)) {
      errors.push('结束时间格式不正确（HH:mm）');
    }

    if (form.startTime && form.endTime && isValidTimeFormat(form.startTime) && isValidTimeFormat(form.endTime)) {
      if (form.durationHours <= 0) {
        errors.push('工时不能为0或负数');
      }
    }
  }

  // 时长打卡模式：时长必填且大于0
  if (form.selectedPunchMode === 'duration') {
    if (!form.durationHours || form.durationHours <= 0) {
      errors.push('请输入有效工时（大于0）');
    }
    if (form.durationHours > 24) {
      errors.push('单次工时不能超过24小时');
    }
  }

  // 日结类型：日结金额必填且大于0
  if (form.selectedRecordType === 'dayRate') {
    if (!form.dayRateAmount || form.dayRateAmount <= 0) {
      errors.push('请输入日结金额（大于0）');
    }
  }

  // 预览收入必须大于0（非日结）
  if (form.selectedRecordType !== 'dayRate' && form.previewEarnings <= 0) {
    errors.push('计算收入异常，请检查设置');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/** 校验薪资设置 */
export function validateSalarySettings(settings: SalarySettings): ValidationResult {
  const errors: string[] = [];

  if (settings.calculationRule === 'base_salary_divide') {
    if (!settings.baseSalary || settings.baseSalary <= 0) {
      errors.push('底薪必须大于0');
    }
    if (!settings.monthlyStandardHours || settings.monthlyStandardHours <= 0) {
      errors.push('月标准工时必须大于0');
    }
  }

  if (settings.calculationRule === 'fixed_hourly') {
    if (!settings.fixedHourlyRate || settings.fixedHourlyRate <= 0) {
      errors.push('固定时薪必须大于0');
    }
  }

  // 倍率必须大于0
  if (settings.regularMultiplier <= 0) {
    errors.push('正班倍率必须大于0');
  }
  if (settings.overtimeMultiplier <= 0) {
    errors.push('加班倍率必须大于0');
  }
  if (settings.weekendMultiplier <= 0) {
    errors.push('周末倍率必须大于0');
  }
  if (settings.holidayMultiplier <= 0) {
    errors.push('节假日倍率必须大于0');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

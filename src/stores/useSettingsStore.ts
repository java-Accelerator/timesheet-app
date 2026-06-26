/** 薪资设置 Store - Zustand + persist */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { SalarySettings, CalculatedRates } from '../models/types';
import {
  DEFAULT_BASE_SALARY,
  DEFAULT_MONTHLY_STANDARD_HOURS,
  DEFAULT_CALCULATION_RULE,
  DEFAULT_FIXED_HOURLY_RATE,
  MULTIPLIER_REGULAR,
  MULTIPLIER_OVERTIME,
  MULTIPLIER_WEEKEND,
  MULTIPLIER_HOLIDAY,
  STORAGE_KEY_SALARY_SETTINGS,
} from '../utils/constants';
import { calculateRates } from '../services/salaryCalculator';

interface SettingsStoreState {
  settings: SalarySettings;
}

interface SettingsStoreActions {
  /** 更新薪资设置（部分更新） */
  updateSettings: (partial: Partial<SalarySettings>) => void;
  /** 重置为默认设置 */
  resetSettings: () => void;
  /** 计算各倍率时薪 */
  getCalculatedRates: () => CalculatedRates;
}

const defaultSettings: SalarySettings = {
  baseSalary: DEFAULT_BASE_SALARY,
  monthlyStandardHours: DEFAULT_MONTHLY_STANDARD_HOURS,
  calculationRule: DEFAULT_CALCULATION_RULE,
  fixedHourlyRate: DEFAULT_FIXED_HOURLY_RATE,
  regularMultiplier: MULTIPLIER_REGULAR,
  overtimeMultiplier: MULTIPLIER_OVERTIME,
  weekendMultiplier: MULTIPLIER_WEEKEND,
  holidayMultiplier: MULTIPLIER_HOLIDAY,
};

export const useSettingsStore = create<SettingsStoreState & SettingsStoreActions>()(
  persist(
    (set, get) => ({
      settings: defaultSettings,

      updateSettings: (partial: Partial<SalarySettings>) => {
        set((state) => ({
          settings: { ...state.settings, ...partial },
        }));
      },

      resetSettings: () => {
        set({ settings: defaultSettings });
      },

      getCalculatedRates: () => {
        return calculateRates(get().settings);
      },
    }),
    {
      name: STORAGE_KEY_SALARY_SETTINGS,
    }
  )
);

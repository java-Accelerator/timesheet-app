/** 统计 Store - Zustand + persist */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { MonthlyStats, AllowanceDeduction, AllowanceDeductionType } from '../models/types';
import { nanoid } from 'nanoid';
import { aggregateMonthlyStats } from '../services/statsAggregator';
import { usePunchStore } from './usePunchStore';
import { useSettingsStore } from './useSettingsStore';

interface StatsStoreState {
  allowancesDeductions: AllowanceDeduction[];
  cachedStats: Record<string, MonthlyStats>; // monthKey -> MonthlyStats
}

interface StatsStoreActions {
  /** 添加补贴/扣款 */
  addAllowanceDeduction: (name: string, amount: number, date: string, type: AllowanceDeductionType) => void;
  /** 删除补贴/扣款 */
  deleteAllowanceDeduction: (id: string) => void;
  /** 获取月度统计（自动聚合） */
  getMonthlyStats: (monthKey: string) => MonthlyStats;
  /** 刷新缓存 */
  refreshStats: () => void;
}

export const useStatsStore = create<StatsStoreState & StatsStoreActions>()(
  persist(
    (set, get) => ({
      allowancesDeductions: [],
      cachedStats: {},

      addAllowanceDeduction: (name: string, amount: number, date: string, type: AllowanceDeductionType) => {
        const item: AllowanceDeduction = {
          id: nanoid(),
          name,
          amount: Math.round(amount * 100) / 100,
          date,
          type,
        };
        set((state) => ({
          allowancesDeductions: [...state.allowancesDeductions, item],
        }));
      },

      deleteAllowanceDeduction: (id: string) => {
        set((state) => ({
          allowancesDeductions: state.allowancesDeductions.filter((ad) => ad.id !== id),
        }));
      },

      getMonthlyStats: (monthKey: string): MonthlyStats => {
        const records = usePunchStore.getState().getMonthRecords(monthKey);
        const settings = useSettingsStore.getState().settings;
        const { allowancesDeductions } = get();

        const monthAD = allowancesDeductions.filter((ad) => ad.date.startsWith(monthKey));
        return aggregateMonthlyStats(records, monthAD, settings, monthKey);
      },

      refreshStats: () => {
        // 清空缓存，下次调用时重新计算
        set({ cachedStats: {} });
      },
    }),
    {
      name: 'stats-data',
    }
  )
);

/** 打卡记录 Store - Zustand + persist */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { nanoid } from 'nanoid';
import type { PunchRecord, PunchFormState } from '../models/types';
import { calculateEarnings, calculateDayRateEarnings } from '../services/salaryCalculator';
import { calculateDurationHours } from '../services/timeCalculator';
import { STORAGE_KEY_PUNCH_RECORDS } from '../utils/constants';
import { useSettingsStore } from './useSettingsStore';

interface PunchStoreState {
  records: PunchRecord[];
  selectedDate: string;   // YYYY-MM-DD 当前选中日期
  selectedMonth: string;  // YYYY-MM 当前选中月份
}

interface PunchStoreActions {
  /** 添加打卡记录 */
  addRecord: (form: PunchFormState, date: string) => PunchRecord;
  /** 删除打卡记录 */
  deleteRecord: (id: string) => void;
  /** 设置选中日期 */
  setSelectedDate: (date: string) => void;
  /** 设置选中月份 */
  setSelectedMonth: (monthKey: string) => void;
  /** 获取某日记录 */
  getDayRecords: (date: string) => PunchRecord[];
  /** 获取某月记录 */
  getMonthRecords: (monthKey: string) => PunchRecord[];
}

export const usePunchStore = create<PunchStoreState & PunchStoreActions>()(
  persist(
    (set, get) => ({
      records: [],
      selectedDate: new Date().toISOString().split('T')[0],
      selectedMonth: new Date().toISOString().split('T')[0].substring(0, 7),

      addRecord: (form: PunchFormState, date: string): PunchRecord => {
        const settings = useSettingsStore.getState().settings;

        // 计算工时
        let durationHours = form.durationHours;
        if (form.selectedPunchMode === 'timeRange') {
          durationHours = calculateDurationHours(form.startTime, form.endTime);
        }

        // 计算收入
        let calculatedEarnings: number;
        let calculatedHours: number;

        if (form.selectedRecordType === 'dayRate') {
          calculatedEarnings = calculateDayRateEarnings(form.dayRateAmount);
          calculatedHours = durationHours;
        } else {
          calculatedEarnings = calculateEarnings({
            recordType: form.selectedRecordType,
            hours: durationHours,
            settings,
          });
          calculatedHours = durationHours;
        }

        const record: PunchRecord = {
          id: nanoid(),
          date,
          shift: form.selectedShift,
          recordType: form.selectedRecordType,
          punchMode: form.selectedPunchMode,
          startTime: form.startTime,
          endTime: form.endTime,
          durationHours: Math.round(durationHours * 100) / 100,
          dayRateAmount: form.dayRateAmount,
          calculatedEarnings,
          calculatedHours: Math.round(calculatedHours * 100) / 100,
          createdAt: new Date().toISOString(),
        };

        set((state) => ({
          records: [...state.records, record],
        }));

        return record;
      },

      deleteRecord: (id: string) => {
        set((state) => ({
          records: state.records.filter((r) => r.id !== id),
        }));
      },

      setSelectedDate: (date: string) => {
        set({ selectedDate: date });
      },

      setSelectedMonth: (monthKey: string) => {
        set({ selectedMonth: monthKey });
      },

      getDayRecords: (date: string) => {
        return get().records.filter((r) => r.date === date);
      },

      getMonthRecords: (monthKey: string) => {
        return get().records.filter((r) => r.date.startsWith(monthKey));
      },
    }),
    {
      name: STORAGE_KEY_PUNCH_RECORDS,
    }
  )
);

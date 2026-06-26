/** TabBar - 底部导航栏 */

import React from 'react';
import { BottomNavigation, BottomNavigationAction, Paper } from '@mui/material';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AssessmentIcon from '@mui/icons-material/Assessment';
import FlagIcon from '@mui/icons-material/Flag';
import PersonIcon from '@mui/icons-material/Person';
import type { TabKey } from '../../models/types';

interface TabBarProps {
  value: TabKey;
  onChange: (tab: TabKey) => void;
}

const tabConfig: { key: TabKey; label: string; icon: React.ReactNode }[] = [
  { key: 'record', label: '记录', icon: <CalendarMonthIcon /> },
  { key: 'stats', label: '统计', icon: <AssessmentIcon /> },
  { key: 'goal', label: '目标', icon: <FlagIcon /> },
  { key: 'settings', label: '我的', icon: <PersonIcon /> },
];

const TabBar: React.FC<TabBarProps> = ({ value, onChange }) => {
  const currentIndex = tabConfig.findIndex((t) => t.key === value);

  return (
    <Paper
      sx={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        pb: 'env(safe-area-inset-bottom, 0px)',
      }}
      elevation={3}
    >
      <BottomNavigation
        value={currentIndex}
        onChange={(_, newIndex) => {
          onChange(tabConfig[newIndex].key);
        }}
        showLabels
        sx={{
          height: 64,
          '& .MuiBottomNavigationAction-root': {
            minWidth: 'auto',
            padding: '6px 0',
            '&.Mui-selected': {
              color: '#1976d2',
            },
          },
        }}
      >
        {tabConfig.map((tab) => (
          <BottomNavigationAction
            key={tab.key}
            label={tab.label}
            icon={tab.icon}
          />
        ))}
      </BottomNavigation>
    </Paper>
  );
};

export default TabBar;

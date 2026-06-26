/** 主入口 - Tab 路由 + 状态联动 */

import React, { useState } from 'react';
import { Box, CssBaseline } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import theme from './theme';
import TabBar from './components/common/TabBar';
import RecordPage from './pages/RecordPage';
import StatsPage from './pages/StatsPage';
import GoalPage from './pages/GoalPage';
import SettingsPage from './pages/SettingsPage';
import type { TabKey } from './models/types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('record');

  const renderPage = () => {
    switch (activeTab) {
      case 'record':
        return <RecordPage />;
      case 'stats':
        return <StatsPage />;
      case 'goal':
        return <GoalPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <RecordPage />;
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: '100vh',
          bgcolor: '#f5f5f5',
          pb: 8, // 底部 tab bar 高度
        }}
      >
        {/* 页面内容 */}
        {renderPage()}

        {/* 底部导航栏 */}
        <TabBar value={activeTab} onChange={setActiveTab} />
      </Box>
    </ThemeProvider>
  );
};

export default App;

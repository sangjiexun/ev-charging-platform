import { theme } from 'antd';
import type { ThemeConfig } from 'antd';

export const appTheme: ThemeConfig = {
  algorithm: theme.darkAlgorithm,
  token: {
    colorPrimary: '#05f2c7', // 更有科技感的青绿色
    colorBgBase: '#0a0a0a',   // 极深灰背景，非纯黑
    colorBgContainer: '#141414', // 组件背景
    colorTextBase: '#ffffff',
    borderRadius: 8,
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
  },
  components: {
    Layout: {
      headerBg: '#141414',
      siderBg: '#0f0f0f',
      bodyBg: '#050505',
    },
    Card: {
      colorBgContainer: '#1a1a1a',
      colorBorderSecondary: '#303030',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.5)',
    },
    Menu: {
      darkItemBg: '#0f0f0f',
      darkItemSelectedBg: 'rgba(5, 242, 199, 0.15)',
      darkItemSelectedColor: '#05f2c7',
    }
  }
};

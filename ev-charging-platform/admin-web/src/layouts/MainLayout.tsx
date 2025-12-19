import React, { useState } from 'react';
import { Layout, Menu, Button, Avatar, Dropdown, Space, Typography } from 'antd';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  DashboardOutlined,
  ThunderboltOutlined,
  UserOutlined,
  SettingOutlined,
  LogoutOutlined,
  BellOutlined,
  FileTextOutlined,
  EnvironmentOutlined,
  BlockOutlined,
  GlobalOutlined,
  DatabaseOutlined,
  SearchOutlined,
  TransactionOutlined,
  GiftOutlined,
  CarOutlined
} from '@ant-design/icons';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const { Header, Sider, Content } = Layout;
const { Text } = Typography;

const MainLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();

  const getSelectedKey = () => {
    if (location.pathname === '/') return ['1'];
    if (location.pathname.startsWith('/piles')) return ['2'];
    if (location.pathname.startsWith('/rental')) return ['/rental'];
    return [location.pathname];
  };

  const userMenu = {
    items: [
      { key: 'profile', icon: <UserOutlined />, label: t('menu.profile') },
      { key: 'settings', icon: <SettingOutlined />, label: t('menu.settings') },
      { type: 'divider' as const },
      { key: 'logout', icon: <LogoutOutlined />, label: t('menu.logout'), danger: true },
    ]
  };

  return (
    <Layout style={{ height: '100vh', overflow: 'hidden' }}>
      <Sider 
        trigger={null} 
        collapsible 
        collapsed={collapsed} 
        width={240}
        style={{ 
          borderRight: '1px solid rgba(255,255,255,0.05)',
          boxShadow: '4px 0 24px rgba(0,0,0,0.2)',
          zIndex: 10
        }}
      >
        <div style={{ 
          height: 64, 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
          whiteSpace: 'nowrap',
          overflow: 'hidden'
        }}>
           {collapsed ? (
             <ThunderboltOutlined style={{ fontSize: 24, color: '#05f2c7' }} />
           ) : (
             <Space>
               <ThunderboltOutlined style={{ fontSize: 24, color: '#05f2c7' }} />
               <span style={{ 
                 color: '#fff', 
                 fontSize: '18px', 
                 fontWeight: 600, 
                 letterSpacing: '1px',
                 background: 'linear-gradient(to right, #fff, #aaa)',
                 WebkitBackgroundClip: 'text',
                 WebkitTextFillColor: 'transparent'
               }}>
                 EV ADMIN
               </span>
             </Space>
           )}
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={getSelectedKey()}
          style={{ padding: '16px 8px', borderRight: 0 }}
          items={[
            {
              key: '1',
              icon: <DashboardOutlined />,
              label: t('menu.dashboard'),
              onClick: () => navigate('/'),
            },
            {
              key: '2',
              icon: <ThunderboltOutlined />,
              label: t('menu.piles'),
              onClick: () => navigate('/piles'),
            },
            {
              key: '/rental',
              icon: <CarOutlined />,
              label: t('menu.rental'),
              onClick: () => navigate('/rental'),
            },
            {
              key: '/users/records',
              icon: <FileTextOutlined />,
              label: t('menu.userRecords'),
              onClick: () => navigate('/users/records'),
            },
            {
              key: 'esg',
              icon: <EnvironmentOutlined />,
              label: t('menu.esg'),
              children: [
                {
                  key: '/esg/carbon-footprint',
                  label: t('menu.carbon'),
                  icon: <EnvironmentOutlined />,
                  onClick: () => navigate('/esg/carbon-footprint'),
                },
                {
                  key: '/esg/points-redemption',
                  label: t('menu.redemption'),
                  icon: <GiftOutlined />,
                  onClick: () => navigate('/esg/points-redemption'),
                },
              ],
            },
            {
              key: 'blockchain',
              icon: <BlockOutlined />,
              label: t('menu.blockchain'),
              children: [
                {
                  key: '/blockchain/browser',
                  label: t('menu.browser'),
                  icon: <SearchOutlined />,
                  onClick: () => navigate('/blockchain/browser'),
                },
                {
                  key: '/blockchain/exchange',
                  label: t('menu.exchange'),
                  icon: <TransactionOutlined />,
                  onClick: () => navigate('/blockchain/exchange'),
                },
                {
                  key: '/blockchain/server',
                  label: t('menu.server'),
                  icon: <DatabaseOutlined />,
                  onClick: () => navigate('/blockchain/server'),
                },
                {
                  key: '/blockchain/map',
                  label: t('menu.map'),
                  icon: <GlobalOutlined />,
                  onClick: () => navigate('/blockchain/map'),
                },
              ],
            },
          ]}
        />
      </Sider>
      <Layout style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <Header style={{ 
          padding: '0 24px', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
          backdropFilter: 'blur(8px)',
          background: 'rgba(20, 20, 20, 0.8)',
          zIndex: 9
        }}>
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{
              fontSize: '16px',
              width: 32,
              height: 32,
              color: '#fff',
            }}
          />
          
          <Space size={24}>
             <Button type="text" icon={<BellOutlined />} style={{ color: '#fff' }} />
             <Dropdown menu={userMenu} placement="bottomRight">
                <Space style={{ cursor: 'pointer' }}>
                  <Avatar style={{ backgroundColor: '#05f2c7', verticalAlign: 'middle' }} size="small">
                    A
                  </Avatar>
                  <Text style={{ color: '#fff' }}>Admin User</Text>
                </Space>
             </Dropdown>
          </Space>
        </Header>
        <Content
          style={{
            margin: 0,
            padding: '24px',
            flex: 1,
            overflowY: 'auto',
            overflowX: 'hidden'
          }}
        >
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default MainLayout;

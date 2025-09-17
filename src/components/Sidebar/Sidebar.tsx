import React from 'react';
import { HomeOutlined, UserOutlined } from '@ant-design/icons';
import { Menu, Layout } from 'antd';
import type { MenuProps } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';

const { Sider } = Layout;

type MenuItem = Required<MenuProps>['items'][number];

function getItem(
  label: React.ReactNode,
  key: React.Key,
  icon?: React.ReactNode,
  children?: MenuItem[],
): MenuItem {
  return { key, icon, children, label } as MenuItem;
}

const Sidebar: React.FC<{ collapsed: boolean; onCollapse: (val: boolean) => void }> = ({
  collapsed,
  onCollapse,
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  const items: MenuItem[] = [
    getItem('Homepage', '/', <HomeOutlined />),
    getItem('User', '/users', <UserOutlined />),
  ];

  return (
    <Sider collapsible collapsed={collapsed} onCollapse={onCollapse}>
      <div className="demo-logo-vertical" />
      <Menu theme="dark" selectedKeys={[location.pathname]} mode="inline" items={items} onClick={({key}) => navigate(key)} />
    </Sider>
  );
};

export default Sidebar;

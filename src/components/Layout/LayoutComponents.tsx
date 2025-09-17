import React, { useState } from 'react';
import type { ReactNode } from 'react';
import { Breadcrumb, Layout, theme } from 'antd';
import Sidebar from '../Sidebar/Sidebar.tsx';
import { Link } from 'react-router-dom';

const { Header, Content, Footer } = Layout;

interface Props {
  children: ReactNode;
}

const LayoutComponents: React.FC<Props> = ({children}) => {
  const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sidebar collapsed={collapsed} onCollapse={setCollapsed} />
      <Layout>
        <Header style={{ padding: 0, background: colorBgContainer }}>
          <h1 style={{ marginTop: 0, marginLeft: 5}}>
            <Link to='/' style={{ color: '#1f4c75'}}>
            My App
            </Link>
          </h1>
        </Header>
        <Content style={{ margin: '0 16px' }}>
          <Breadcrumb style={{ margin: '16px 0' }} />
          <div
            style={{
              padding: 24,
              minHeight: 360,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
            }}
          >
            {children}
          </div>
        </Content>

        <Footer style={{ textAlign: 'center' }} />
      </Layout>
    </Layout>
  );
};

export default LayoutComponents;

import React, { useState } from 'react';
import { Layout } from 'antd';
import Sidebar from './Sidebar';
import Header from './Header';
import Footer from './Footer';
import { Outlet } from 'react-router-dom';

const { Sider, Content } = Layout;

const AppLayout = () => {
  const [collapsed, setCollapsed] = useState(false); // Toggle sidebar collapse

  const toggleCollapsed = () => {
    setCollapsed(prev => !prev); // Toggle function
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider collapsible collapsed={collapsed} onCollapse={toggleCollapsed}>
        <Sidebar collapsed={collapsed} toggleCollapsed={toggleCollapsed} />
      </Sider>

      <Layout>
        <Header collapsed={collapsed} toggleCollapsed={toggleCollapsed} />

        <Content style={{ margin: '24px', padding: 24, background: '#fff' }}>
          <Outlet /> {/* Render pages inside layout */}
        </Content>

        <Footer />
      </Layout>
    </Layout>
  );
};

export default AppLayout;

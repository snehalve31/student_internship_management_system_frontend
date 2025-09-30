// Sidebar.jsx
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ContainerOutlined,
  DesktopOutlined,
  HomeOutlined,
  SnippetsOutlined,
  DeploymentUnitOutlined,
  NodeIndexOutlined,
  StarOutlined,
  SubnodeOutlined,
} from '@ant-design/icons';
import { Menu } from 'antd';
import { Margin } from '@mui/icons-material';
import clogo from "../imagese/onlyc.png";
// Map current pathname to key
const routeToKey = {
  '/home': '1',
  '/about': '2',
  '/report': '3',
  '/team': '4',
  '/getting': '5',
  '/component': '6',
  '/utiliti': '7',
  '/api': '8',
  '/documentation': '9',
};

const Sidebar = ({ collapsed }) => {
  const location = useLocation();
  const [data, setData] = useState([]);

  const selectedKey = routeToKey[location.pathname] || '1';

  const items = [
    {
      key: '1',
      icon: <HomeOutlined />,
      label: <Link to="/applayout/home">Home</Link>,
    },
    // {
    //   key: '2',
    //   icon: <DesktopOutlined />,
    //   label: <Link to="/applayout/about">About</Link>,
    // },
    // {
    //   key: '3',
    //   icon: <ContainerOutlined />,
    //   label: <Link to="/applayout/report">Report</Link>,
    // },
    // {
    //   key: '4',
    //   icon: <ContainerOutlined />,
    //   label: <Link to="/applayout/team">Team</Link>,
    // },
    // {
    //   key: '5',
    //   icon: <SnippetsOutlined />,
    //   label: <Link to="/applayout/getting">Getting_Started</Link>,
    // },
    // {
    //   key: '6',
    //   icon: <DeploymentUnitOutlined />,
    //   label: <Link to="/applayout/content">Content</Link>,
    // },
    // {
    //   key: '7',
    //   icon: <NodeIndexOutlined />,
    //   label: <Link to="/applayout/utiliti">Utilities</Link>,
    // },
    // {
    //   key: '8',
    //   icon: <StarOutlined />,
    //   label: <Link to="/applayout/api">Api</Link>,
    // },
    // {
    //   key: '9',
    //   icon: <SubnodeOutlined />,
    //   label: <Link to="/applayout/documentation">Documentation</Link>,
    // },
  ];

  useEffect(() => {
    // fetch('http://127.0.0.1:3003/menu1s').then((result)=>{
    //   result.json().then((resp)=>{
    //     console.log('result',resp)
    //     setData("resp")
    //   })
    // })

    // fetch("http://127.0.0.1:3003/sidebarrs").then((result)=>{
    //   result.json().then((resp)=>{
    //     console.log('result',resp);
    //     setData("resp")
    //   })
    // })
  }, []);

  console.log(data);

  return (
    <>
    <img src={clogo} alt=""    sx={{
              width: { xs: "100%", sm: "50%" },
              height: "37px",
              mb: { xs: 1, sm: 0 },
            mt:5
            }} style={{ marginTop: '20px' }}
/>
    <Menu
       
      selectedKeys={[selectedKey]}
      mode="inline"
      theme="dark"
      inlineCollapsed={collapsed}
      items={items}
      
    />
    </>
  );
};

export default Sidebar;

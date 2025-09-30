// App.jsx
// import React, { Component } from 'react';
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import AppLayout from './component/Layout/AppLayout';
import About from './component/Layout/About';
import Home from './component/Layout/Home';
import Report from './component/Layout/Report';
import Team from './component/Layout/Team';
import Getting from './component/Layout/Getting_Started';
import Content from './component/Layout/Content';
import Utilities from './component/Layout/Utilities';
import Api from './component/Layout/Api';
import Documentation from './component/Layout/Documentation';
import Login from './component/Layout/Loginn'
import Userregister from './component/Layout/Userregister'
// import Submenu from './component/Layout/Submenu';
import Sidemenutable from'./component/Layout/Sidemenutable';
import ParameterMasterFrom from './component/Layout/ParameterMasterForm';
import Rolemaster from './component/Layout/Rolemaster';
import Form from'./component/Layout/Form'
import Stable from './component/Layout/Stable';
import Nameinfo from './component/Layout/Nameinfo';
import Layoutprint from './component/Layout/Layoutprint'
function App() {
  const router = createBrowserRouter([
     {
      path:'/',
      element:<Navigate to ='/applayout'/>,
    },
    {
      path:'/login',
      element:<Login/>,
    },
  {
      path:'/user',
      element:<Userregister/>,

    },
// {
//       path:'/submenu',
//       element:<Submenu/>

// },   
// {
//   path:'/submenu/:id',
//   element:<Submenu/>
// }, 
{
  path:'/parametermasterfrom',
  element:<ParameterMasterFrom/>
},
{
  path:'/parametermasterfrom/id',
  element:<ParameterMasterFrom/>
},
{
      path:'/sidetable',
      element:<Sidemenutable/>

},
{
      path:'/rolemaster',
      element:<Rolemaster/>

},
{
      path: '/applayout',
      element: <AppLayout/>,
      children: [
        { path: 'home', element: <Form/>},
        { path: 'home/:id', element: <Form/>},
        { path: '/applayout/home/stable', element: <Stable /> }, // /applayout/home/stable
        {path:'/applayout/home/nameinfo',element:<Nameinfo/>},
        {path:'/applayout/home/layoutprint',element:<Layoutprint/>},
        { path: 'about', element: <About/> },
        { path: 'report', element: <Report/> },
        { path: 'team', element: <Team/> },
        { path: 'getting', element: <Getting/> },
        { path: 'content', element: <Content/> },
        { path: 'utiliti', element: <Utilities/> },
        { path: 'api', element: <Api/> },
        { path: 'Documentation', element: <Documentation/> },

      ],
    },
    //  {
    //   path: '/',
    //   element: <Sub1 />,
    //   children: [
    //     { path: 'english', element: <English /> },
    //     { path: 'marathi', element: <Marathi /> },
        
    //   ],
    // },
  ]);

  return (
    <RouterProvider router={router} />
  );
}

export default App;

import React from 'react';
import { Outlet } from 'react-router-dom';
import TopNavBar from './TopNavBar';
import SideNavBar from './SideNavBar';
import MobileNavBar from './MobileNavBar';

const Layout = ({ children }) => {
  return (
    <div className="bg-surface text-on-surface min-h-screen font-body selection:bg-primary/30">
      <TopNavBar />
      <SideNavBar />
      
      {/* 
        This wrapper pushes the content down to account for the fixed TopNavBar, 
        and right to account for the fixed SideNavBar on desktop screens.
      */}
      <div className="md:ml-64 pt-20 pb-20 relative z-10 flex flex-col min-h-screen">
        {/* We use children if provided directly, otherwise Outlet for react-router nested routes */}
        {children || <Outlet />}
      </div>
      
      <MobileNavBar />
    </div>
  );
};

export default Layout;

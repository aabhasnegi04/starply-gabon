import React, { useState } from 'react';
import { Box, useMediaQuery } from '@mui/material';
import Sidebar, { drawerWidth } from './Sidebar';

const DashboardLayout = ({ children, user, onLogout }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const isMobile = useMediaQuery('(max-width:900px)');
  
  const companyName = user?.selectedCompany?.name || '—';
  const username = user?.username || 'User';

  const handleSidebarToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleSidebarClose = () => {
    setSidebarOpen(false);
  };

  return (
    <Box sx={{ 
      minHeight: '100vh', 
      bgcolor: 'linear-gradient(120deg, #e0c9b1 0%, #f5ecd7 100%)', 
      backgroundAttachment: 'fixed', 
      pb: 6, 
      display: 'flex', 
      overflowX: 'hidden',
      pt: isMobile ? '56px' : 0 // Account for mobile app bar
    }}>
      <Sidebar 
        open={isMobile ? sidebarOpen : true} 
        onClose={handleSidebarToggle}
        companyName={companyName} 
        username={username} 
        onLogout={onLogout} 
      />
      <Box sx={{ 
        flexGrow: 1, 
        ml: isMobile ? 0 : `${drawerWidth}px`, 
        width: '100%', 
        minHeight: '100vh', 
        p: { xs: 1, sm: 2, md: 4 }, 
        transition: 'margin-left 0.3s', 
        overflowX: 'hidden',
        mt: isMobile ? 0 : 0
      }}>
        {children}
      </Box>
    </Box>
  );
};

export default DashboardLayout;

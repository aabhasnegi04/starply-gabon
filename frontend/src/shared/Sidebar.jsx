import React from 'react';
import { 
  Box, 
  Typography, 
  Avatar, 
  Divider, 
  Drawer, 
  List, 
  ListItemIcon, 
  ListItemText, 
  ListItemButton,
  useMediaQuery,
  IconButton,
  AppBar,
  Toolbar
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import DescriptionIcon from '@mui/icons-material/Description';
import BusinessIcon from '@mui/icons-material/Business';
import HistoryIcon from '@mui/icons-material/History';
import LogoutIcon from '@mui/icons-material/Logout';
import MenuIcon from '@mui/icons-material/Menu';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import ViewListIcon from '@mui/icons-material/ViewList';
import DirectionsBoatIcon from '@mui/icons-material/DirectionsBoat';
import { useLocation, useNavigate } from 'react-router-dom';

const drawerWidth = 260;

const Sidebar = ({ open = true, onClose, onLogout, companyName, username }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const isMobile = useMediaQuery('(max-width:900px)');

  const links = [
    { label: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
    { label: 'Container Search', icon: <DescriptionIcon />, path: '/dashboard/documents' },
    { label: 'Client Documents', icon: <BusinessIcon />, path: '/dashboard/client-documents' },
    { label: 'Invoice Search', icon: <ReceiptLongIcon />, path: '/dashboard/invoice' },
    { label: 'PO Search', icon: <ViewListIcon />, path: '/dashboard/po' },
    { label: 'Draft BL Search', icon: <DirectionsBoatIcon />, path: '/dashboard/draftbl' },
    { label: 'Company Profile', icon: <BusinessIcon />, path: '/dashboard/company', disabled: true },
    { label: 'Activity', icon: <HistoryIcon />, path: '/dashboard/activity', disabled: true },
  ];

  const isSelected = (path) => {
    if (path === '/dashboard') return location.pathname === '/dashboard';
    return location.pathname.startsWith(path);
  };

  const handleNavigate = (path, disabled) => {
    if (disabled) return;
    navigate(path);
    // Close drawer on mobile after navigation
    if (isMobile && onClose) {
      onClose();
    }
  };

  const handleLogout = () => {
    onLogout();
    // Close drawer on mobile after logout
    if (isMobile && onClose) {
      onClose();
    }
  };

  const drawerContent = (
    <>
      <Box sx={{ p: { xs: 2, sm: 3 }, pb: { xs: 1, sm: 2 }, textAlign: 'center' }}>
        {/* Logo - using img instead of Avatar to prevent cutting */}
        <Box sx={{ mb: 2, display: 'flex', justifyContent: 'center' }}>
          <img 
            src="/starply-logo.png" 
            alt="Star Ply Gabon" 
            onClick={() => handleNavigate('/dashboard', false)}
            role="button"
            aria-label="Go to dashboard"
            style={{ 
              maxWidth: '100%', 
              height: 'auto',
              maxHeight: '60px',
              objectFit: 'contain',
              cursor: 'pointer'
            }} 
          />
        </Box>
        
        <Typography 
          variant={isMobile ? 'h6' : 'h6'} 
          fontWeight={900} 
          sx={{ 
            letterSpacing: { xs: 1, sm: 2 }, 
            fontFamily: 'Montserrat, Merriweather, serif', 
            color: '#fff8ee', 
            mb: 1,
            fontSize: { xs: '1rem', sm: '1.25rem' }
          }}
        >
          Dashboard
        </Typography>
        
        <Typography 
          variant={isMobile ? 'body2' : 'body2'} 
          sx={{ 
            color: '#fff8ee', 
            opacity: 0.9, 
            mb: 1, 
            fontWeight: 600,
            fontSize: { xs: '0.875rem', sm: '0.875rem' }
          }}
        >
          {username || 'User'}
        </Typography>
        
        {/* Company name - always visible with better styling */}
        <Typography 
          variant="body2" 
          sx={{ 
            color: '#fff8ee', 
            opacity: 0.9, 
            fontWeight: 500,
            fontSize: { xs: '0.75rem', sm: '0.875rem' },
            lineHeight: 1.3,
            wordBreak: 'break-word',
            hyphens: 'auto'
          }}
        >
          {companyName || 'Company Name'}
        </Typography>
      </Box>
      <Divider sx={{ mb: 1, bgcolor: '#fff8ee', opacity: 0.25 }} />
      <List sx={{ px: 0 }}>
        {links.map((link) => (
          <ListItemButton
            key={link.label}
            disabled={link.disabled}
            selected={isSelected(link.path)}
            onClick={() => handleNavigate(link.path, link.disabled)}
            sx={{
              borderRadius: 0,
              mb: 0,
              color: '#fff8ee',
              px: { xs: 2, sm: 3 },
              py: { xs: 1, sm: 1.5 },
              '& .MuiListItemIcon-root': { color: '#fff8ee' },
              '&:hover': { bgcolor: 'rgba(255,248,238,0.12)' },
              '&.Mui-selected': { bgcolor: 'rgba(255,248,238,0.18)', color: '#fff8ee', '& .MuiListItemIcon-root': { color: '#fff8ee' } },
              '&.Mui-disabled': { opacity: 0.6, cursor: 'default' },
            }}
          >
            <ListItemIcon sx={{ minWidth: { xs: 32, sm: 36 } }}>
              {link.icon}
            </ListItemIcon>
            <ListItemText 
              primary={link.label} 
              sx={{ 
                '& .MuiTypography-root': { 
                  fontSize: { xs: '0.875rem', sm: '1rem' },
                  fontWeight: 500
                } 
              }}
            />
          </ListItemButton>
        ))}
        <ListItemButton 
          onClick={handleLogout} 
          sx={{ 
            borderRadius: 0, 
            mt: 0, 
            color: '#fff8ee', 
            px: { xs: 2, sm: 3 },
            py: { xs: 1, sm: 1.5 },
            '& .MuiListItemIcon-root': { color: '#fff8ee' }, 
            '&:hover': { bgcolor: 'rgba(255,248,238,0.12)' } 
          }}
        >
          <ListItemIcon sx={{ minWidth: { xs: 32, sm: 36 } }}>
            <LogoutIcon />
          </ListItemIcon>
          <ListItemText 
            primary="Logout" 
            sx={{ 
              '& .MuiTypography-root': { 
                fontSize: { xs: '0.875rem', sm: '1rem' },
                fontWeight: 500
              } 
            }}
          />
        </ListItemButton>
      </List>
      <Box sx={{ flexGrow: 1 }} />
      <Box sx={{ 
        p: { xs: 1.5, sm: 2 }, 
        textAlign: 'center', 
        fontSize: { xs: 10, sm: 12 }, 
        color: '#fff8ee', 
        opacity: 0.8 
      }}>
        &copy; {new Date().getFullYear()} Star Ply Gabon
      </Box>
    </>
  );

  return (
    <>
      {/* Mobile App Bar with Menu Button */}
      {isMobile && (
        <AppBar 
          position="fixed" 
          sx={{ 
            zIndex: (theme) => theme.zIndex.drawer + 1,
            background: 'linear-gradient(135deg, #8d6748 0%, #bfa074 100%)',
            boxShadow: '0 2px 8px rgba(141,103,72,0.2)'
          }}
        >
          <Toolbar sx={{ minHeight: { xs: 56, sm: 64 } }}>
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={onClose}
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
            <Box sx={{ display: 'flex', alignItems: 'center', flex: 1 }}>
              <img 
                src="/starply-logo.png" 
                alt="Star Ply Gabon" 
                onClick={() => handleNavigate('/dashboard', false)}
                role="button"
                aria-label="Go to dashboard"
                style={{ 
                  height: '32px',
                  objectFit: 'contain',
                  marginRight: '12px',
                  cursor: 'pointer'
                }} 
              />
              <Typography 
                variant="h6" 
                sx={{ 
                  fontWeight: 700,
                  fontSize: { xs: '1rem', sm: '1.25rem' }
                }}
              >
                {username || 'User'}
              </Typography>
            </Box>
          </Toolbar>
        </AppBar>
      )}

      {/* Drawer */}
      <Drawer
        variant={isMobile ? 'temporary' : 'permanent'}
        open={open}
        onClose={onClose}
        PaperProps={{
          sx: {
            width: drawerWidth,
            borderRadius: 0,
            background: 'linear-gradient(180deg, #7a5a3f 0%, #8d6748 100%)',
            color: '#fff8ee',
            border: 'none',
            boxShadow: isMobile ? '2px 0 16px 0 rgba(0,0,0,0.3)' : '2px 0 16px 0 rgba(141,103,72,0.18)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            pt: isMobile ? 0 : 0,
            overflowX: 'hidden',
            boxSizing: 'border-box',
            ...(isMobile && {
              mt: '56px', // Account for mobile app bar
              height: 'calc(100vh - 56px)'
            })
          },
        }}
        ModalProps={{ 
          keepMounted: true,
          ...(isMobile && {
            BackdropProps: {
              sx: { backgroundColor: 'rgba(0,0,0,0.5)' }
            }
          })
        }}
      >
        {drawerContent}
      </Drawer>
    </>
  );
};

export default Sidebar;
export { drawerWidth };

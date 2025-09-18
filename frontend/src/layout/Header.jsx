import React, { useEffect, useState } from 'react';
import { AppBar, Toolbar, Button, Box, IconButton, Drawer, List, ListItemButton, ListItemText, Divider, useMediaQuery } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';

const navLinks = [
  { label: 'Home', section: 'banner' },
  { label: 'Products', section: 'products' },
  { label: 'About', section: 'how-we-work' },
];

function Header({ scrollToSection, onLoginClick }) {
  const isDesktop = useMediaQuery('(min-width:900px)');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setHasScrolled(window.scrollY > 2);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Inline styles reused for nav buttons to ensure gradients are never applied
  const navButtonSx = {
    position: 'relative',
    fontWeight: 600,
    textTransform: 'none',
    fontFamily: 'Montserrat, Merriweather, Roboto, Arial, sans-serif',
    color: 'text.primary',
    mx: { xs: 0.25, sm: 0.75 },
    my: { xs: 0.25, sm: 0 },
    px: { xs: 0.75, sm: 1.25 },
    py: 1,
    fontSize: { xs: '0.98em', sm: '1em' },
    borderRadius: 0,
    letterSpacing: 0.3,
    '&, &:hover, &:active, &:focus': {
      background: 'none !important',
      backgroundColor: 'transparent !important',
      backgroundImage: 'none !important',
      boxShadow: 'none',
    },
    '&::after': {
      content: '""',
      position: 'absolute',
      left: '50%',
      transform: 'translateX(-50%)',
      bottom: 6,
      height: 2,
      width: 0,
      backgroundColor: 'primary.main',
      transition: 'width 180ms ease',
    },
    '&:hover': {
      color: 'primary.main',
    },
    '&:hover::after': {
      width: '70%',
    },
  };

  const loginButtonSx = {
    ml: { xs: 0.5, sm: 2 },
    fontWeight: 900,
    textTransform: 'none',
    fontSize: '1.02em',
    borderRadius: 8,
    px: 2.75,
    py: 1,
    color: '#ffffff',
    backgroundImage: 'none !important',
    backgroundColor: (theme) => theme.palette.primary.main,
    boxShadow: '0 2px 8px rgba(141,103,72,0.18)',
    '&:hover': {
      backgroundColor: (theme) => theme.palette.primary.dark,
      boxShadow: '0 6px 16px rgba(141,103,72,0.25)',
    },
  };

  return (
    <AppBar
      position="sticky"
      color="transparent"
      elevation={0}
      sx={{
        top: 0,
        zIndex: (theme) => theme.zIndex.appBar,
        boxShadow: hasScrolled ? '0 6px 12px rgba(0,0,0,0.06)' : '0 1px 2px rgba(0,0,0,0.04)',
        borderBottom: '1px solid rgba(0,0,0,0.06)',
        backgroundColor: '#ffffff',
        borderRadius: 0,
      }}
    >
      <Toolbar
        sx={{
          maxWidth: 1240,
          width: '100%',
          mx: 'auto',
          px: { xs: 2, sm: 3, md: 4 },
          minHeight: { xs: 64, md: 72 },
          gap: { xs: 1, sm: 2 },
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
          <Box
            onClick={() => scrollToSection ? scrollToSection('banner') : window.scrollTo({ top: 0, behavior: 'smooth' })}
            sx={{ cursor: 'pointer', display: 'inline-flex', alignItems: 'center' }}
            aria-label="Go to top"
            role="button"
          >
            <img
              src="/starply-logo.png"
              alt="Star Ply Gabon Logo"
              style={{ height: 'clamp(32px, 6vw, 48px)', marginRight: 0, borderRadius: 0 }}
            />
          </Box>
        </Box>

        {isDesktop ? (
          <>
            {navLinks.map(({ label, section }) => (
              <Button
                key={label}
                color="inherit"
                variant="text"
                disableRipple
                onClick={() => scrollToSection(section)}
                sx={navButtonSx}
              >
                {label}
              </Button>
            ))}
            <Button
              variant="contained"
              color="primary"
              disableRipple
              onClick={onLoginClick}
              sx={loginButtonSx}
            >
              Login
            </Button>
          </>
        ) : (
          <>
            <IconButton
              edge="end"
              aria-label="menu"
              onClick={() => setMobileOpen(true)}
              sx={{
                color: 'text.primary',
                '&, &:hover, &:active, &:focus': {
                  background: 'none !important',
                  backgroundColor: 'transparent !important',
                  backgroundImage: 'none !important',
                  boxShadow: 'none',
                },
              }}
            >
              <MenuIcon />
            </IconButton>
            <Drawer
              anchor="right"
              open={mobileOpen}
              onClose={() => setMobileOpen(false)}
              PaperProps={{
                sx: {
                  width: 300,
                  borderRadius: 0,
                  backgroundColor: '#ffffff',
                },
              }}
            >
              <Box sx={{ px: 2, py: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Box
                    onClick={() => {
                      setMobileOpen(false);
                      scrollToSection ? scrollToSection('banner') : window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    sx={{ cursor: 'pointer', display: 'inline-flex', alignItems: 'center' }}
                    aria-label="Go to top"
                    role="button"
                  >
                    <img
                      src="/starply-logo.png"
                      alt="Star Ply Gabon Logo"
                      style={{ height: 36, borderRadius: 0 }}
                    />
                  </Box>
                </Box>
              </Box>
              <Divider />
              <List>
                {navLinks.map(({ label, section }) => (
                  <ListItemButton
                    key={label}
                    onClick={() => {
                      setMobileOpen(false);
                      scrollToSection(section);
                    }}
                  >
                    <ListItemText
                      primary={label}
                      primaryTypographyProps={{
                        fontFamily: 'Montserrat, Merriweather, Roboto, Arial, sans-serif',
                        fontWeight: 600,
                      }}
                    />
                  </ListItemButton>
                ))}
              </List>
              <Divider />
              <Box sx={{ p: 2 }}>
                <Button
                  fullWidth
                  variant="contained"
                  color="primary"
                  disableRipple
                  onClick={() => {
                    setMobileOpen(false);
                    onLoginClick();
                  }}
                  sx={{
                    ...loginButtonSx,
                    ml: 0,
                  }}
                >
                  Login
                </Button>
              </Box>
            </Drawer>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
}

export default Header; 
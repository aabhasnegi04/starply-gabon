import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { keyframes } from '@emotion/react';

// Use local public asset (16:9 recommended)
const bannerImg = '/veneer2.jpg';

const fadeSlideDown = keyframes`
  from { opacity: 0; transform: translateY(-16px); }
  to { opacity: 1; transform: translateY(0); }
`;

const HeroSection = ({ scrollToSection, isMobile }) => (
  <Box
    id="banner"
    sx={{
      width: '100%',
      position: 'relative',
      display: 'grid',
      placeItems: 'center',
      m: 0,
      p: 0,
      overflow: 'hidden',
      height: { xs: '100vh', sm: 'auto' },
      aspectRatio: { xs: 'unset', sm: '16 / 9' },
      minHeight: { xs: 0, sm: 420, md: 520 },
      backgroundColor: 'background.default',
      boxShadow: '0 8px 32px 0 rgba(141,103,72,0.18)',
    }}
  >
    <Box
      sx={{
        position: 'absolute',
        inset: 0,
        zIndex: 2,
        background: {
          xs: 'linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.15) 35%, rgba(0,0,0,0.05) 100%)',
          sm: 'transparent',
        },
        pointerEvents: 'none',
      }}
    />
    <Box
      sx={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        backgroundImage: `url(${bannerImg})`,
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: { xs: 'center', sm: 'center' },
        zIndex: 1,
      }}
    />
    <Box
      sx={{
        position: 'relative',
        zIndex: 3,
        bgcolor: { xs: 'rgba(255,248,238,0.95)', sm: 'rgba(255,248,238,0.92)' },
        p: { xs: 2.5, sm: 4, md: 6 },
        borderRadius: { xs: 3, sm: 6, md: 8 },
        boxShadow: '0 8px 32px 0 rgba(141,103,72,0.18)',
        textAlign: { xs: 'left', sm: 'center' },
        width: { xs: '90%', sm: 'min(95%, 720px)' },
        animation: `${fadeSlideDown} 500ms ease-out`,
        backdropFilter: { xs: 'blur(6px)', sm: 'blur(4px)' },
        border: '1.5px solid #e0c9b1',
        transition: 'background 0.5s, box-shadow 0.3s',
      }}
    >
      <Typography variant={isMobile ? 'h3' : 'h1'} gutterBottom color="primary" sx={{ fontWeight: 900, letterSpacing: { xs: 0.5, sm: 2 }, fontFamily: 'Montserrat, Merriweather, Roboto, Arial, sans-serif', mb: { xs: 1.25, sm: 2 }, textShadow: { xs: '0 1px 6px #fff8ee88', sm: '0 2px 8px #fff8ee99' }, fontSize: { xs: '1.35em', sm: '2em', md: '2.5em' }, lineHeight: { xs: 1.2, sm: 1.25 } }}>
        Welcome to Star Ply Gabon  
      </Typography>
      <Typography variant={isMobile ? 'h6' : 'h4'} color="text.primary" gutterBottom sx={{ fontWeight: 600, fontFamily: 'Montserrat, Merriweather, Roboto, Arial, sans-serif', mb: { xs: 2, sm: 3 }, textShadow: '0 1px 4px #fff8ee66', fontSize: { xs: '1.02em', sm: '1.2em', md: '1.5em' }, lineHeight: { xs: 1.45, sm: 1.5 } }}>
        Premium Plywood Solutions for Every Need
      </Typography>
      <Button
        variant="contained"
        color="primary"
        size="large"
        sx={{
          mt: { xs: 1.25, sm: 2 },
          borderRadius: 99,
          px: { xs: 2, sm: 5 },
          py: { xs: 1.1, sm: 1.5 },
          fontWeight: 700,
          fontFamily: 'Montserrat, Merriweather, Roboto, Arial, sans-serif',
          boxShadow: 8,
          letterSpacing: 1,
          fontSize: { xs: 16, sm: 20 },
          width: { xs: '100%', sm: 'auto' },
        }}
        onClick={() => scrollToSection('why')}
      >
        Explore Products
      </Button>
    </Box>
  </Box>
);

export default HeroSection; 
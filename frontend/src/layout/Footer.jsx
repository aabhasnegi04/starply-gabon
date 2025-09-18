import React from 'react';
import { Box, Typography, Link } from '@mui/material';

const Footer = () => (
  <Box sx={{
    width: '100%',
    bgcolor: '#000',
    borderTop: '1px solid rgba(255,255,255,0.08)',
    py: { xs: 3, sm: 4 },
    textAlign: 'center',
    fontFamily: 'Montserrat, Merriweather, Roboto, Arial, sans-serif',
    color: 'rgba(255,255,255,0.85)',
    fontWeight: 600,
    fontSize: { xs: 13, sm: 15, md: 16 },
    letterSpacing: 1,
    mt: 6,
  }}>
    <Typography variant="body2" sx={{ mb: 1.5, fontFamily: 'inherit', color: 'inherit', fontSize: { xs: 12, sm: 14, md: 15 } }}>
      © {new Date().getFullYear()} Star Ply Gabon. All rights reserved.
    </Typography>
    <Box sx={{ display: 'flex', justifyContent: 'center', gap: { xs: 1, sm: 3 }, flexWrap: 'wrap', mt: 1, flexDirection: { xs: 'column', sm: 'row' }, alignItems: 'center' }}>
      <Link href="#banner" underline="hover" sx={{ color: 'rgba(255,255,255,0.9)', mx: 1, fontWeight: 700, fontFamily: 'Montserrat, Merriweather, Roboto, Arial, sans-serif', transition: 'color 0.2s', fontSize: { xs: 14, sm: 16 }, py: 0.5, '&:hover': { color: '#bfa074', textDecoration: 'underline' } }}>
        Home
      </Link>
      <Link href="#products" underline="hover" sx={{ color: 'rgba(255,255,255,0.9)', mx: 1, fontWeight: 700, fontFamily: 'Montserrat, Merriweather, Roboto, Arial, sans-serif', transition: 'color 0.2s', fontSize: { xs: 14, sm: 16 }, py: 0.5, '&:hover': { color: '#bfa074', textDecoration: 'underline' } }}>
        Products
      </Link>
    </Box>
  </Box>
);

export default Footer; 
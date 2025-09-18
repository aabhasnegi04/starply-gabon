import React from 'react';
import { Box, Typography } from '@mui/material';

const FeatureCard = ({ icon, title, description }) => (
  <Box sx={{ bgcolor: 'background.paper', p: 4, borderRadius: 3, boxShadow: 6, border: '1px solid #e0c9b1', display: 'flex', flexDirection: 'column', alignItems: 'center', transition: 'box-shadow 0.2s, transform 0.2s', '&:hover': { boxShadow: 12, transform: 'translateY(-4px) scale(1.03)' }, minHeight: 200 }}>
    {icon && <Box sx={{ fontSize: 48, color: 'primary.main', mb: 2 }}>{icon}</Box>}
    <Typography variant="h6" color="secondary" gutterBottom sx={{ fontWeight: 700, fontFamily: 'Montserrat, Merriweather, Roboto, Arial, sans-serif' }}>
      {title}
    </Typography>
    <Typography variant="body2" color="text.secondary" align="center">
      {description}
    </Typography>
  </Box>
);

export default FeatureCard; 
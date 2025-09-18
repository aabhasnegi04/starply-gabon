import React from 'react';
import { Typography, Box } from '@mui/material';

const SectionTitle = ({ title, subtitle, align = 'center' }) => (
  <Box sx={{ mb: 4, textAlign: align }}>
    <Typography variant="h4" color="primary" sx={{ fontWeight: 800, fontFamily: 'Montserrat, Merriweather, Roboto, Arial, sans-serif', letterSpacing: 1, mb: subtitle ? 1 : 0 }}>
      {title}
    </Typography>
    {subtitle && (
      <Typography variant="subtitle1" color="text.secondary" sx={{ fontFamily: 'Montserrat, Merriweather, Roboto, Arial, sans-serif', mb: 1 }}>
        {subtitle}
      </Typography>
    )}
  </Box>
);

export default SectionTitle; 
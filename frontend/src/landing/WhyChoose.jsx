import React from 'react';
import { Box, Typography } from '@mui/material';
import FeatureCard from '../shared/FeatureCard';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import SpaIcon from '@mui/icons-material/Spa';
import ViewModuleIcon from '@mui/icons-material/ViewModule';

const features = [
  {
    icon: <WorkspacePremiumIcon fontSize="large" color="primary" />, title: 'Superior Quality', description: 'Our plywood is engineered for strength, durability, and a flawless finish.'
  },
  {
    icon: <SpaIcon fontSize="large" color="primary" />, title: 'Eco-Friendly', description: 'Responsibly sourced wood and sustainable manufacturing processes.'
  },
  {
    icon: <ViewModuleIcon fontSize="large" color="primary" />, title: 'Wide Range', description: 'From construction to interiors, we have plywood for every application.'
  },
];

const WhyChoose = ({ isMobile }) => (
  <Box
    id="why"
    sx={{
      position: 'relative',
      width: '100%',
      py: { xs: 3, md: 6 },
      px: { xs: 2, md: 4 },
      borderRadius: 0,
      overflow: 'hidden',
      boxShadow: '0 8px 32px 0 rgba(141,103,72,0.08)',
      backgroundImage: "url('/veneer.jpg')",
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      transition: 'background 0.3s',
    }}
  >
    <Box
      sx={{
        position: 'absolute',
        inset: 0,
        zIndex: 1,
        borderRadius: 0,
        background: {
          xs: 'linear-gradient(to bottom, rgba(0,0,0,0.18), rgba(0,0,0,0.08))',
          md: 'linear-gradient(to bottom, rgba(0,0,0,0.12), rgba(0,0,0,0.06))',
        },
        pointerEvents: 'none',
      }}
    />
    <Box sx={{ position: 'relative', zIndex: 2, textAlign: 'center', mb: 2, mx: 'auto', width: { xs: '92%', sm: '88%', md: 'min(95%, 1100px)' } }}>
      <Box
        sx={{
          display: 'inline-block',
          px: { xs: 2, md: 3 },
          py: { xs: 1, md: 1.5 },
          bgcolor: { xs: 'rgba(255,248,238,0.95)', md: 'background.paper' },
          borderRadius: { xs: 3, md: 3 },
          border: '1px solid #e0c9b1',
          boxShadow: '0 6px 20px rgba(0,0,0,0.12)',
          backdropFilter: { xs: 'blur(6px)', md: 'blur(2px)' }
        }}
      >
        <Typography
          variant="h4"
          sx={{
            fontWeight: 900,
            fontFamily: 'Montserrat, Merriweather, Roboto, Arial, sans-serif',
            letterSpacing: { xs: 0.5, md: 1 },
            color: 'primary.main',
            mb: 0,
            fontSize: { xs: '1.25rem', sm: '1.6rem', md: '2rem' },
          }}
        >
          Why Choose Star Ply Gabon?
        </Typography>
      </Box>
    </Box>
    <Box sx={{ position: 'relative', zIndex: 2, mx: 'auto', width: { xs: '92%', sm: '88%', md: 'min(95%, 1100px)' } }}>
      <Box data-aos="fade-up" sx={{ mt: { xs: 3, sm: 4, md: 6 }, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' }, gap: { xs: 2.5, sm: 3, md: 4 }, justifyContent: 'center' }}>
        {features.map((f) => (
          <FeatureCard key={f.title} icon={f.icon} title={f.title} description={f.description} />
        ))}
      </Box>
    </Box>
  </Box>
);

export default WhyChoose; 
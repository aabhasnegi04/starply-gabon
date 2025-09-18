import React from 'react';
import { Box, Avatar, Typography } from '@mui/material';
import { keyframes } from '@mui/system';
import SectionTitle from '../shared/SectionTitle';

const partners = [
  { name: 'CLARKE VENEERS AND PLYWOOD' },
  { name: 'ASCORP SINGAPORE PTE. LTD.' },
  { name: 'FOHAM HOUTAGENTUREN B. V.' },
  { name: 'STAR PLY INTERNATIONAL DMCC' },
  { name: 'WOOD INTERNATIONAL AGENCY LIMITED' },
  { name: 'ARGO FINE IMPORTS' },
  { name: 'SWARTLAND INVESTMENTS(PTY) LTD' },
  { name: 'ROUGIER AFRIQUE INTERNATIONAL' },
  { name: 'INTERNATIONAL PLYWOOD IMPORT & EXPORT' },
];

const scroll = keyframes`
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
`;

const PartnersSection = () => (
  <Box sx={{ width: '100%', py: { xs: 6, md: 8 }, px: { xs: 2, md: 8 }, bgcolor: '#ffffff' }}>
    <Box sx={{ mx: 'auto', width: { xs: '92%', sm: '88%', md: 'min(95%, 1100px)' } }}>
      <SectionTitle title="Our Partners" subtitle="Trusted by industry leaders" />

      <Box
        sx={{
          mt: 4,
          position: 'relative',
          overflow: 'hidden',
          borderTop: '6px solid #bfa074',
          borderBottom: '6px solid #bfa074',
          width: '100vw',
          left: '50%',
          transform: 'translateX(-50%)',
          py: 2,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            width: '200%',
            animation: `${scroll} 30s linear infinite`,
            '&:hover': { animationPlayState: 'paused' },
          }}
        >
          {[...partners, ...partners].map((p, idx) => (
            <Box
              key={`${p.name}-${idx}`}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: '#ffffff',
                borderRadius: 4,
                boxShadow: '0 2px 8px 0 rgba(141,103,72,0.10)',
                border: '3px solid #e0c9b1',
                p: 2,
                minWidth: { xs: 220, sm: 240 },
                mx: { xs: 1.25, sm: 1.5, md: 2 },
                transition: 'box-shadow 0.2s, border 0.2s, transform 0.2s',
                '&:hover': {
                  boxShadow: '0 8px 32px 0 rgba(141,103,72,0.18)',
                  borderColor: '#bfa074',
                  transform: 'translateY(-4px) scale(1.02)',
                },
              }}
            >
              <Avatar sx={{ width: { xs: 56, sm: 64 }, height: { xs: 56, sm: 64 }, bgcolor: 'primary.main', color: '#fff', mb: 1, fontWeight: 800 }}>
                {p.name?.[0] ?? ''}
              </Avatar>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'text.primary', fontFamily: 'Montserrat, Merriweather, Roboto, Arial, sans-serif', textAlign: 'center', fontSize: { xs: 13, sm: 14 } }}>
                {p.name}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  </Box>
);

export default PartnersSection; 
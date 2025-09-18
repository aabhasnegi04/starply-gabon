import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Box, Typography, Grid, Avatar, IconButton, Fade } from '@mui/material';
import SectionTitle from '../shared/SectionTitle';
import ForestIcon from '@mui/icons-material/Forest';
import PrecisionManufacturingIcon from '@mui/icons-material/PrecisionManufacturing';
import FactCheckIcon from '@mui/icons-material/FactCheck';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

const steps = [
  { icon: <ForestIcon fontSize="large" color="primary" />, title: 'Sourcing', desc: 'Sustainably sourced premium wood.' },
  { icon: <PrecisionManufacturingIcon fontSize="large" color="primary" />, title: 'Manufacturing', desc: 'Advanced processes for perfect plywood.' },
  { icon: <FactCheckIcon fontSize="large" color="primary" />, title: 'Quality Check', desc: 'Rigorous inspection for every sheet.' },
  { icon: <LocalShippingIcon fontSize="large" color="primary" />, title: 'Delivery', desc: 'On-time, safe delivery to your site.' },
];

const ProcessSection = () => {
  const totalSteps = steps.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalSteps);
  }, [totalSteps]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalSteps) % totalSteps);
  }, [totalSteps]);

  useEffect(() => {
    if (isHovered) return;
    const id = setInterval(goNext, 5500);
    return () => clearInterval(id);
  }, [goNext, isHovered]);

  const activeStep = useMemo(() => steps[activeIndex], [activeIndex]);

  return (
    <Box id="how-we-work" sx={{ width: '100%', py: { xs: 3, md: 6 }, px: { xs: 2, md: 4 }, bgcolor: '#ffffff' }}>
      <Box sx={{ mx: 'auto', width: { xs: '92%', sm: '88%', md: 'min(95%, 1100px)' } }}>
        <SectionTitle title="How We Work" subtitle="Our process ensures the best plywood for you" />

        <Box
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') goNext();
            if (e.key === 'ArrowLeft') goPrev();
            if (e.key === ' ' || e.key === 'Enter') goNext();
          }}
          role="region"
          aria-roledescription="carousel"
          aria-label="How we work steps"
          tabIndex={0}
          sx={{
            position: 'relative',
            mt: { xs: 2, md: 3 },
            display: 'flex',
            alignItems: 'stretch',
            justifyContent: 'center',
            minHeight: { xs: 220, sm: 240, md: 260 },
          }}
        >
          <IconButton aria-label="Previous step" onClick={goPrev} sx={{ position: 'absolute', left: -8, top: '50%', transform: 'translateY(-50%)', zIndex: 3, bgcolor: '#ffffff', color: '#8d6748', border: '1px solid #e0c9b1', '&:hover': { bgcolor: '#ffffff' } }}>
            <ChevronLeftIcon />
          </IconButton>

          <Fade in timeout={450} key={activeIndex}>
            <Box
              onClick={goNext}
              role="button"
              aria-label={`Step ${activeIndex + 1}: ${activeStep.title}. Click to view next.`}
              sx={{
                cursor: 'pointer',
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                gap: { xs: 2, sm: 3 },
                alignItems: 'center',
                p: { xs: 2.25, sm: 3 },
                bgcolor: '#ffffff',
                borderRadius: 4,
                border: '5px solid #bfa074',
                boxShadow: '0 8px 24px rgba(141,103,72,0.12)',
                width: '100%',
                maxWidth: 900,
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                '&:hover': { transform: { md: 'translateY(-2px)' }, boxShadow: { md: '0 16px 36px rgba(141,103,72,0.2)' } },
                textAlign: { xs: 'center', sm: 'left' },
              }}
            >
              <Avatar sx={{ bgcolor: '#e0c9b1', color: '#4e342e', width: { xs: 56, sm: 64 }, height: { xs: 56, sm: 64 } }}>
                {activeStep.icon}
              </Avatar>
              <Box sx={{ flex: 1 }}>
                <Typography variant="h6" sx={{ fontWeight: 700, fontFamily: 'Montserrat, Merriweather, Roboto, Arial, sans-serif', mb: 0.5, fontSize: { xs: 16, sm: 18 } }}>
                  {activeStep.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: 14, sm: 15 }, lineHeight: { xs: 1.5, sm: 1.6 } }}>
                  {activeStep.desc}
                </Typography>
              </Box>
            </Box>
          </Fade>

          <IconButton aria-label="Next step" onClick={goNext} sx={{ position: 'absolute', right: -8, top: '50%', transform: 'translateY(-50%)', zIndex: 3, bgcolor: '#ffffff', color: '#8d6748', border: '1px solid #e0c9b1', '&:hover': { bgcolor: '#ffffff' } }}>
            <ChevronRightIcon />
          </IconButton>
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mt: 2 }}>
          {steps.map((_, i) => (
            <Box
              key={i}
              onClick={() => setActiveIndex(i)}
              sx={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                border: '1px solid #8d6748',
                bgcolor: i === activeIndex ? '#8d6748' : '#ffffff',
                cursor: 'pointer',
                transition: 'background-color 0.2s',
              }}
            />
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default ProcessSection; 
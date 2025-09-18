import React, { useEffect, useMemo, useState, useCallback } from 'react';
import { Box, Card, CardContent, Typography, Avatar, IconButton, Fade } from '@mui/material';
import SectionTitle from '../shared/SectionTitle';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

const testimonials = [
  {
    name: 'A. Kumar',
    text: 'Star Ply Gabon wood is the best I have used. Strong, reliable, and beautiful finish!',
    photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=A.Kumar&backgroundType=gradientLinear',
  },
  {
    name: 'Priya S.',
    text: 'Excellent service and top-notch quality. My go-to supplier for all projects.',
    photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=PriyaS&backgroundType=gradientLinear',
  },
  {
    name: 'M. Oumar',
    text: 'Eco-friendly and durable. Highly recommended for anyone in the construction business.',
    photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=MOumar&backgroundType=gradientLinear',
  },
];

const TestimonialsSection = () => {
  const total = testimonials.length;
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);

  const next = useCallback(() => setIndex((p) => (p + 1) % total), [total]);
  const prev = useCallback(() => setIndex((p) => (p - 1 + total) % total), [total]);

  useEffect(() => {
    if (hovered) return;
    const id = setInterval(next, 6000);
    return () => clearInterval(id);
  }, [next, hovered]);

  const active = useMemo(() => testimonials[index], [index]);

  return (
    <Box sx={{ width: '100%', py: { xs: 6, md: 10 }, px: { xs: 2, md: 8 }, bgcolor: '#ffffff' }}>
      <Box sx={{ mx: 'auto', width: { xs: '92%', sm: '88%', md: 'min(95%, 1100px)' } }}>
        <SectionTitle title="What Our Customers Say" subtitle="Trusted by professionals across the region" />

        <Box
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Testimonials"
          sx={{ position: 'relative', mt: { xs: 2, md: 3 }, minHeight: { xs: 240, sm: 260 }, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <IconButton aria-label="Previous" onClick={prev} sx={{ position: 'absolute', left: -8, color: '#8d6748', bgcolor: '#ffffff', border: '1px solid #e0c9b1', '&:hover': { bgcolor: '#ffffff' } }}>
            <ChevronLeftIcon />
          </IconButton>

          <Fade in timeout={450} key={index}>
            <Card sx={{ borderRadius: 4, boxShadow: '0 8px 32px 0 rgba(141,103,72,0.10)', p: { xs: 2, sm: 2.5 }, display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: { xs: 220, sm: 240 }, bgcolor: '#ffffff', border: '2px solid #e0c9b1', maxWidth: 700 }}>
              <Avatar src={active.photo} alt={active.name} sx={{ width: { xs: 56, sm: 64 }, height: { xs: 56, sm: 64 }, mb: 1.5, bgcolor: '#e0c9b1' }} />
              <CardContent sx={{ textAlign: 'center', p: 0, mt: 0.5 }}>
                <Typography variant="body1" sx={{ fontStyle: 'italic', mb: { xs: 1.5, sm: 2 }, fontSize: { xs: 14, sm: 15.5 } }}>
                  "{active.text}"
                </Typography>
                <Typography variant="subtitle2" color="primary" sx={{ fontWeight: 700, fontFamily: 'Montserrat, Merriweather, Roboto, Arial, sans-serif', fontSize: { xs: 14, sm: 15 } }}>
                  {active.name}
                </Typography>
              </CardContent>
            </Card>
          </Fade>

          <IconButton aria-label="Next" onClick={next} sx={{ position: 'absolute', right: -8, color: '#8d6748', bgcolor: '#ffffff', border: '1px solid #e0c9b1', '&:hover': { bgcolor: '#ffffff' } }}>
            <ChevronRightIcon />
          </IconButton>
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mt: 2 }}>
          {testimonials.map((_, i) => (
            <Box key={i} onClick={() => setIndex(i)} sx={{ width: 10, height: 10, borderRadius: '50%', border: '1px solid #8d6748', bgcolor: i === index ? '#8d6748' : '#ffffff', cursor: 'pointer' }} />
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default TestimonialsSection; 
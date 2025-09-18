import React from 'react';
import { Box, Card, CardMedia, CardContent, Typography, Button } from '@mui/material';

const products = [
  {
    name: 'Okoume Face veneer',
    image: 'https://purbanchallumbers.com/images/faceveneer.jpg',
    spec: 'Face grade sheets, 0.3–0.6mm',
  },
  {
    name: 'Okoume Core veneer',
    image: 'https://tiimg.tistatic.com/fp/2/001/462/core-veneer-860.jpg',
    spec: 'Core grade sheets, 0.8–2.5mm',
  },
  {
    name: 'Lumber',
    image: 'https://www.buildradicals.com/wp-content/uploads/2020/03/lumber.jpg',
    spec: 'Multiple species, custom sizes',
  },
  {
    name: 'Solid Wood',
    image: 'https://wknightconsulting.com/wp-content/uploads/2023/06/solid-wood-removebg-preview.png.webp',
    spec: 'Boards and slabs for premium applications',
  },
];

const ProductShowcase = () => (
  <Box
    id="products"
    sx={{
      width: '100%',
      py: { xs: 3, sm: 6, md: 8 },
      px: 0,
      position: 'relative',
      overflow: 'visible',
      backgroundImage: "url('/walnut_PDS.jpg')",
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
    }}
  >
    <Box
      sx={{
        position: 'absolute',
        inset: 0,
        zIndex: 1,
        background: {
          xs: 'linear-gradient(to bottom, rgba(0,0,0,0.18), rgba(0,0,0,0.08))',
          md: 'linear-gradient(to bottom, rgba(0,0,0,0.12), rgba(0,0,0,0.06))',
        },
        pointerEvents: 'none',
      }}
    />
    <Box sx={{ position: 'relative', zIndex: 2, textAlign: 'center', mb: 4, mx: 'auto', width: { xs: '92%', sm: '88%', md: 'min(95%, 1100px)' } }}>
      <Box
        sx={{
          display: 'inline-block',
          px: { xs: 2, md: 3 },
          py: { xs: 1, md: 1.5 },
          bgcolor: { xs: 'rgba(255,248,238,0.95)', md: 'background.paper' },
          borderRadius: 3,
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
            fontSize: { xs: '1.25rem', sm: '1.6rem', md: '2rem' },
          }}
        >
          Our Products
        </Typography>
        <Typography
          variant="subtitle1"
          sx={{
            mt: { xs: 0.25, md: 0.5 },
            color: 'text.secondary',
            fontFamily: 'Montserrat, Merriweather, Roboto, Arial, sans-serif',
            fontSize: { xs: '0.9rem', sm: '1rem' }
          }}
        >
          What we supply
        </Typography>
      </Box>
    </Box>
    <Box
      sx={{
        position: 'relative',
        zIndex: 2,
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
        gap: { xs: 2.5, sm: 3, md: 4 },
        maxWidth: 1400,
        width: { xs: '92%', sm: '88%', md: 'min(95%, 1100px)' },
        mx: 'auto',
      }}
    >
      {products.map((product) => (
        <Box key={product.name} sx={{ display: 'flex' }}>
          <Card
            sx={{
              borderRadius: 5,
              boxShadow: '0 8px 32px 0 rgba(141,103,72,0.18)',
              border: '2px solid #e0c9b1',
              transition: 'box-shadow 0.25s, transform 0.25s, border 0.25s',
              bgcolor: 'background.paper',
              '&:hover': {
                boxShadow: '0 16px 48px 0 rgba(141,103,72,0.28)',
                borderColor: '#bfa074',
                transform: 'translateY(-6px) scale(1.02)',
              },
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'stretch',
              minHeight: { xs: 320, sm: 360, md: 420 },
              width: '100%',
            }}
          >
            <CardMedia
              component="img"
              image={product.image}
              alt={product.name}
              sx={{
                objectFit: 'cover',
                borderTopLeftRadius: 20,
                borderTopRightRadius: 20,
                borderBottom: '1.5px solid #e0c9b1',
                height: { xs: 160, sm: 200, md: 240 },
              }}
            />
            <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <Typography variant="h6" sx={{ fontWeight: 800, fontFamily: 'Montserrat, Merriweather, Roboto, Arial, sans-serif', mb: 1, color: '#8d6748', fontSize: { xs: 16, sm: 18, md: 20 } }}>
                {product.name}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3, fontFamily: 'Montserrat, Merriweather, Roboto, Arial, sans-serif', fontSize: { xs: 14, sm: 16, md: 17 } }}>
                {product.spec}
              </Typography>
              <Button
                variant="contained"
                color="primary"
                size="large"
                sx={{
                  borderRadius: 99,
                  px: { xs: 2, sm: 4 },
                  fontWeight: 700,
                  fontFamily: 'Montserrat, Merriweather, Roboto, Arial, sans-serif',
                  boxShadow: 4,
                  letterSpacing: 1,
                  alignSelf: { xs: 'stretch', sm: 'center' },
                  bgcolor: '#8d6748',
                  color: '#fff8ee',
                  fontSize: { xs: 14, sm: 16, md: 18 },
                  width: { xs: '100%', sm: 'auto' },
                  '&:hover': {
                    bgcolor: '#bfa074',
                    color: '#4e342e',
                  },
                }}
              >
                Learn More
              </Button>
            </CardContent>
          </Card>
        </Box>
      ))}
    </Box>
  </Box>
);

export default ProductShowcase; 
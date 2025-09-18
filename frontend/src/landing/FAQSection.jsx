import React from 'react';
import { Box, Accordion, AccordionSummary, AccordionDetails, Typography, Divider } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import SectionTitle from '../shared/SectionTitle';

const faqs = [
  { q: 'What makes StarPly Gabon unique?', a: 'Our wood is made from premium wood, sustainably sourced and manufactured to the highest standards.' },
  { q: 'Do you offer custom sizes?', a: 'Yes, we can provide custom sizes and thicknesses to meet your project needs.' },
  { q: 'Is your plywood eco-friendly?', a: 'Absolutely! We use sustainable forestry practices and eco-friendly manufacturing.' },
  { q: 'How can I get a quote?', a: 'Contact us via the form or phone, and our team will provide a tailored quote promptly.' },
  { q: 'Do you deliver nationwide?', a: 'Yes, we deliver across the country with reliable logistics partners.' },
];

const FAQSection = () => (
  <Box sx={{ width: '100%', py: { xs: 6, md: 10 }, px: { xs: 2, md: 8 }, bgcolor: '#ffffff' }}>
    <Box sx={{ mx: 'auto', width: { xs: '92%', sm: '88%', md: 'min(95%, 1100px)' } }}>
      <SectionTitle title="Frequently Asked Questions" subtitle="Everything you need to know about our plywood" />
    {faqs.map((faq, idx) => (
      <React.Fragment key={faq.q}>
        <Accordion
          disableGutters
          sx={{
            mb: 0,
            borderRadius: 4,
            boxShadow: '0 2px 10px rgba(141,103,72,0.08)',
            border: '2px solid #e0c9b1',
            bgcolor: '#ffffff',
            '&:before': { display: 'none' },
            '&:hover': { borderColor: '#bfa074', background: '#fff9ef' },
            transition: 'border 0.2s, background 0.2s, box-shadow 0.2s',
          }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: '#bfa074' }} />} sx={{ px: { xs: 2, sm: 3 }, py: { xs: 1.25, sm: 2 } }}>
            <Typography sx={{ fontWeight: 700, fontFamily: 'Montserrat, Merriweather, Roboto, Arial, sans-serif', fontSize: { xs: 16, sm: 18 }, color: '#8d6748' }}>{faq.q}</Typography>
          </AccordionSummary>
          <AccordionDetails sx={{ px: { xs: 2, sm: 3 }, pb: { xs: 1.5, sm: 2 }, pt: 0 }}>
            <Typography sx={{ fontFamily: 'Montserrat, Merriweather, Roboto, Arial, sans-serif', color: '#4e342e', fontSize: { xs: 14, sm: 16 }, lineHeight: { xs: 1.6, sm: 1.7 } }}>{faq.a}</Typography>
          </AccordionDetails>
        </Accordion>
        {idx < faqs.length - 1 && <Divider sx={{ my: { xs: 1.75, sm: 2.25 }, borderColor: '#e0c9b1' }} />}
      </React.Fragment>
    ))}
    </Box>
  </Box>
);

export default FAQSection; 
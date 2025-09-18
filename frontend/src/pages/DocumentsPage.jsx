import React, { useState } from 'react';
import { Box, Paper, Typography, TextField, Button, Grid, Card, CardContent, Chip, Divider, IconButton, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Avatar, useMediaQuery } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import DescriptionIcon from '@mui/icons-material/Description';
import DashboardLayout from '../shared/DashboardLayout';
import { apiBase } from '../utils/config.js';

function resolveFileUrl(path) {
  if (!path) return null;
  if (/^https?:\/\//i.test(path)) return path;
  return `${apiBase}${path.startsWith('/') ? '' : '/'}${path}`;
}

const DocumentsPage = ({ user, onLogout }) => {
  const [contno, setContno] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [results, setResults] = useState([]);
  
  const isMobile = useMediaQuery('(max-width:600px)');
  const isTablet = useMediaQuery('(max-width:900px)');

  const onSearch = async () => {
    if (!contno) return;
    setLoading(true);
    setError(null);
    setResults([]);
    try {
      const res = await fetch(`${apiBase}/api/docs/container?contno=${encodeURIComponent(contno.trim())}`);
      const data = await res.json();
      if (data.success) {
        // Sort results by DOCUMENTNO in ascending order
        const sortedResults = (data.data || []).sort((a, b) => {
          const docA = parseInt(a.DOCUMENTNO) || 0;
          const docB = parseInt(b.DOCUMENTNO) || 0;
          return docA - docB;
        });
        setResults(sortedResults);
      } else {
        setError(data.message || 'Search failed');
      }
    } catch (e) {
      setError('Network error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout user={user} onLogout={onLogout}>
      <Box 
        sx={{ 
          maxWidth: 1400, 
          mx: 'auto', 
          mt: { xs: 2, md: 4 }, 
          px: { xs: 1, sm: 2 },
          position: 'relative',
          minHeight: '100vh',
          '&::before': {
            content: '""',
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: `
              url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><defs><pattern id="wood" patternUnits="userSpaceOnUse" width="100" height="100"><rect width="100" height="100" fill="%23f5ecd7"/><path d="M0 0 L100 0 L100 2 L0 2 Z" fill="%23e0c9b1" opacity="0.3"/><path d="M0 10 L100 10 L100 12 L0 12 Z" fill="%23e0c9b1" opacity="0.2"/><path d="M0 20 L100 20 L100 22 L0 22 Z" fill="%23e0c9b1" opacity="0.25"/><path d="M0 30 L100 30 L100 32 L0 32 Z" fill="%23e0c9b1" opacity="0.2"/><path d="M0 40 L100 40 L100 42 L0 42 Z" fill="%23e0c9b1" opacity="0.3"/><path d="M0 50 L100 50 L100 52 L0 52 Z" fill="%23e0c9b1" opacity="0.15"/><path d="M0 60 L100 60 L100 62 L0 62 Z" fill="%23e0c9b1" opacity="0.25"/><path d="M0 70 L100 70 L100 72 L0 72 Z" fill="%23e0c9b1" opacity="0.2"/><path d="M0 80 L100 80 L100 82 L0 82 Z" fill="%23e0c9b1" opacity="0.3"/><path d="M0 90 L100 90 L100 92 L0 92 Z" fill="%23e0c9b1" opacity="0.2"/><path d="M0 98 L100 98 L100 100 L0 100 Z" fill="%23e0c9b1" opacity="0.25"/></pattern></defs><rect width="100" height="100" fill="url(%23wood)"/></svg>'),
              radial-gradient(circle at 20% 80%, rgba(141,103,72,0.04) 0%, transparent 50%),
              radial-gradient(circle at 80% 20%, rgba(191,160,116,0.04) 0%, transparent 50%),
              radial-gradient(circle at 40% 40%, rgba(224,201,177,0.03) 0%, transparent 50%),
              linear-gradient(135deg, rgba(245,236,215,0.8) 0%, rgba(240,230,210,0.6) 100%)
            `,
            backgroundSize: '200px 200px, 600px 600px, 800px 800px, 1000px 1000px, 100% 100%',
            backgroundPosition: '0 0, 0 0, 400px 400px, 200px 200px, 0 0',
            backgroundRepeat: 'repeat, no-repeat, no-repeat, no-repeat, no-repeat',
            pointerEvents: 'none',
            zIndex: -1,
            opacity: 0.7,
          },
          '&::after': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `
              radial-gradient(ellipse at top left, rgba(191,160,116,0.1) 0%, transparent 50%),
              radial-gradient(ellipse at bottom right, rgba(141,103,72,0.08) 0%, transparent 50%)
            `,
            pointerEvents: 'none',
            zIndex: 0,
          }
        }}
      >
        {/* Hero Search Section */}
        <Paper 
          elevation={0}
          sx={{ 
            p: { xs: 3, sm: 4, md: 6 }, 
            mb: { xs: 4, sm: 6 }, 
            borderRadius: { xs: 2, sm: 3 }, 
            background: 'linear-gradient(135deg, rgba(255,248,238,0.92) 0%, rgba(245,236,215,0.88) 100%)',
            boxShadow: '0 20px 60px 0 rgba(141,103,72,0.15)',
            backdropFilter: 'blur(12px)',
            border: '2px solid rgba(224,201,177,0.4)',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '4px',
              background: 'linear-gradient(90deg, #bfa074 0%, #8d6748 100%)',
            },
            '&::after': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'radial-gradient(circle at 30% 70%, rgba(191,160,116,0.05) 0%, transparent 70%)',
              pointerEvents: 'none',
            }
          }}
        >
          <Box sx={{ position: 'relative', zIndex: 1 }}>
            <Typography 
              variant={isMobile ? 'h4' : 'h3'} 
              fontWeight={900} 
              color="primary.main" 
              sx={{ 
                mb: { xs: 2, sm: 3 }, 
                fontFamily: 'Montserrat, Merriweather, serif', 
                letterSpacing: { xs: 1, sm: 3 },
                textShadow: '0 2px 4px rgba(141,103,72,0.1)',
                fontSize: { xs: '1.5rem', sm: '2rem', md: '2.5rem' }
              }}
            >
              Document Search
            </Typography>
            <Typography 
              variant={isMobile ? 'body1' : 'h6'} 
              color="text.secondary" 
              sx={{ 
                mb: { xs: 3, sm: 5 }, 
                fontWeight: 500, 
                opacity: 0.8,
                maxWidth: 600,
                mx: 'auto',
                lineHeight: 1.6,
                fontSize: { xs: '0.875rem', sm: '1rem' }
              }}
            >
              Search and access your company's documents by container number. 
              Find invoices, certificates, and shipping documents instantly.
            </Typography>
            
            <Box sx={{ 
              display: 'flex', 
              gap: { xs: 2, sm: 3 }, 
              flexDirection: { xs: 'column', sm: 'row' },
              flexWrap: 'wrap', 
              justifyContent: 'center',
              alignItems: 'center',
              maxWidth: 700,
              mx: 'auto'
            }}>
              <TextField
                label="Container Number"
                value={contno}
                onChange={(e) => setContno(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && onSearch()}
                sx={{ 
                  width: { xs: '100%', sm: 'auto' },
                  minWidth: { xs: '100%', sm: 320 },
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    fontSize: { xs: '1rem', sm: '1.1rem' },
                    bgcolor: 'rgba(255,255,255,0.9)',
                    backdropFilter: 'blur(8px)',
                    '& fieldset': {
                      borderColor: 'rgba(141,103,72,0.3)',
                      borderWidth: '2px',
                    },
                    '&:hover fieldset': {
                      borderColor: 'rgba(191,160,116,0.5)',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#8d6748',
                      borderWidth: '3px',
                    }
                  }
                }}
                InputProps={{
                  startAdornment: <DescriptionIcon sx={{ mr: { xs: 1, sm: 2 }, color: 'primary.main', opacity: 0.7 }} />
                }}
              />
              <Button 
                variant="contained" 
                color="primary" 
                onClick={onSearch} 
                disabled={loading || !contno} 
                startIcon={loading ? <SearchIcon /> : <SearchIcon />}
                sx={{ 
                  borderRadius: 2, 
                  px: { xs: 4, sm: 6 }, 
                  py: { xs: 1.5, sm: 2 },
                  fontWeight: 800, 
                  fontSize: { xs: '1rem', sm: '1.1rem' },
                  minHeight: { xs: 48, sm: 56 },
                  width: { xs: '100%', sm: 'auto' },
                  background: 'linear-gradient(135deg, #8d6748 0%, #bfa074 100%)',
                  boxShadow: '0 8px 24px rgba(141,103,72,0.3)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #bfa074 0%, #8d6748 100%)',
                    boxShadow: '0 12px 32px rgba(141,103,72,0.4)',
                    transform: 'translateY(-2px)',
                  },
                  '&:disabled': {
                    background: 'linear-gradient(135deg, #ccc 0%, #999 100%)',
                    boxShadow: 'none',
                    transform: 'none',
                  }
                }}
              >
                {loading ? 'Searching...' : 'Search Documents'}
              </Button>
            </Box>
            
            {error && (
              <Typography 
                color="error" 
                sx={{ 
                  mt: { xs: 2, sm: 3 }, 
                  fontWeight: 600,
                  p: { xs: 1.5, sm: 2 },
                  bgcolor: 'rgba(244,67,54,0.1)',
                  borderRadius: 2,
                  border: '1px solid rgba(244,67,54,0.3)',
                  fontSize: { xs: '0.875rem', sm: '1rem' }
                }}
              >
                {error}
              </Typography>
            )}
          </Box>
        </Paper>

        {/* Results Section */}
        {results.length > 0 && (
          <Box sx={{ mb: 4, position: 'relative', zIndex: 1 }}>
            <Box sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              mb: { xs: 3, sm: 4 },
              flexDirection: { xs: 'column', sm: 'row' },
              gap: { xs: 1, sm: 0 }
            }}>
              <Typography 
                variant={isMobile ? 'h5' : 'h4'} 
                fontWeight={800} 
                color="primary.main" 
                sx={{ mr: { xs: 0, sm: 2 } }}
              >
                Search Results
              </Typography>
              <Chip 
                label={`${results.length} document${results.length !== 1 ? 's' : ''} found`}
                sx={{ 
                  bgcolor: 'primary.main', 
                  color: 'white', 
                  fontWeight: 700,
                  borderRadius: 2,
                  px: 2,
                  py: 1,
                  boxShadow: '0 2px 8px rgba(141,103,72,0.2)',
                  fontSize: { xs: '0.75rem', sm: '0.875rem' }
                }}
              />
            </Box>
            
            {/* Document List */}
            <Box sx={{ 
              bgcolor: 'rgba(255,248,238,0.85)', 
              border: '2px solid rgba(224,201,177,0.4)', 
              borderRadius: { xs: 2, sm: 3 },
              backdropFilter: 'blur(12px)',
              boxShadow: '0 8px 32px rgba(141,103,72,0.12)',
              overflow: 'hidden'
            }}>
              {results.map((row, idx) => {
                const fileUrl = resolveFileUrl(row.DOCFILEPATH || row.DOCFILE || row.FILEPATH);
                return (
                  <Box key={idx}>
                    <Box 
                      sx={{ 
                        p: { xs: 2, sm: 3 },
                        display: 'flex',
                        alignItems: 'center',
                        gap: { xs: 2, sm: 3 },
                        transition: 'background-color 0.2s',
                        flexDirection: { xs: 'column', sm: 'row' },
                        '&:hover': {
                          bgcolor: 'rgba(141,103,72,0.04)',
                        },
                        ...(idx !== results.length - 1 && {
                          borderBottom: '1px solid rgba(224,201,177,0.3)'
                        })
                      }}
                    >
                      {/* Document Icon and Name */}
                      <Box sx={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        minWidth: { xs: '100%', sm: 200 }, 
                        flex: '1 1 auto',
                        width: { xs: '100%', sm: 'auto' },
                        mb: { xs: 1, sm: 0 }
                      }}>
                        <Avatar sx={{ 
                          fontSize: { xs: 24, sm: 32 }, 
                          color: 'primary.main', 
                          mr: { xs: 1, sm: 2 },
                          bgcolor: 'primary.main',
                          background: 'linear-gradient(135deg, #8d6748 0%, #bfa074 100%)',
                          boxShadow: '0 2px 8px rgba(141,103,72,0.2)',
                          width: { xs: 40, sm: 48 },
                          height: { xs: 40, sm: 48 }
                        }}>
                          <DescriptionIcon />
                        </Avatar>
                        <Box sx={{ flex: 1, minWidth: 0 }}>
                          <Typography 
                            variant={isMobile ? 'subtitle1' : 'h6'} 
                            fontWeight={800} 
                            color="primary.main" 
                            sx={{ 
                              mb: 0.5,
                              fontSize: { xs: '0.875rem', sm: '1rem' },
                              wordBreak: 'break-word'
                            }}
                          >
                            {row.DOCUMENTNAME || row.DOCNAME || 'Document'}
                          </Typography>
                          <Typography 
                            variant={isMobile ? 'caption' : 'body2'} 
                            color="text.secondary" 
                            sx={{ 
                              fontSize: { xs: '0.75rem', sm: '0.875rem' }, 
                              fontWeight: 500 
                            }}
                          >
                            {row.ContentType || 'Document'}
                          </Typography>
                        </Box>
                      </Box>

                      {/* Container Info */}
                      <Box sx={{ 
                        minWidth: { xs: '100%', sm: 150 }, 
                        flex: '0 0 auto',
                        width: { xs: '100%', sm: 'auto' },
                        mb: { xs: 1, sm: 0 }
                      }}>
                        <Typography 
                          variant={isMobile ? 'caption' : 'body2'} 
                          sx={{ 
                            fontWeight: 600, 
                            color: 'text.secondary', 
                            mb: 0.5,
                            fontSize: { xs: '0.75rem', sm: '0.875rem' }
                          }}
                        >
                          Container
                        </Typography>
                        <Typography 
                          variant={isMobile ? 'body2' : 'body1'} 
                          sx={{ 
                            fontWeight: 700, 
                            color: 'primary.main',
                            fontSize: { xs: '0.875rem', sm: '1rem' }
                          }}
                        >
                          {row.CONTAINERNO || row.CONTAINER || '-'}
                        </Typography>
                      </Box>

                      {/* Document Number */}
                      <Box sx={{ 
                        minWidth: { xs: '100%', sm: 100 }, 
                        flex: '0 0 auto',
                        width: { xs: '100%', sm: 'auto' },
                        mb: { xs: 1, sm: 0 }
                      }}>
                        <Typography 
                          variant={isMobile ? 'caption' : 'body2'} 
                          sx={{ 
                            fontWeight: 600, 
                            color: 'text.secondary', 
                            mb: 0.5,
                            fontSize: { xs: '0.75rem', sm: '0.875rem' }
                          }}
                        >
                          Doc #
                        </Typography>
                        <Typography 
                          variant={isMobile ? 'body2' : 'body1'} 
                          sx={{ 
                            fontWeight: 600,
                            fontSize: { xs: '0.875rem', sm: '1rem' }
                          }}
                        >
                          {row.DOCUMENTNO || '-'}
                        </Typography>
                      </Box>

                      {/* Entry Date */}
                      <Box sx={{ 
                        minWidth: { xs: '100%', sm: 180 }, 
                        flex: '0 0 auto',
                        width: { xs: '100%', sm: 'auto' },
                        mb: { xs: 1, sm: 0 }
                      }}>
                        <Typography 
                          variant={isMobile ? 'caption' : 'body2'} 
                          sx={{ 
                            fontWeight: 600, 
                            color: 'text.secondary', 
                            mb: 0.5,
                            fontSize: { xs: '0.75rem', sm: '0.875rem' }
                          }}
                        >
                          Entry Date
                        </Typography>
                        <Typography 
                          variant={isMobile ? 'body2' : 'body1'} 
                          sx={{ 
                            fontSize: { xs: '0.75rem', sm: '0.875rem' }
                          }}
                        >
                          {row.ENTRYDATE || row.ENTRYTIME || '-'}
                        </Typography>
                      </Box>

                      {/* Status */}
                      <Box sx={{ 
                        minWidth: { xs: '100%', sm: 100 }, 
                        flex: '0 0 auto',
                        width: { xs: '100%', sm: 'auto' },
                        mb: { xs: 1, sm: 0 }
                      }}>
                        <Typography 
                          variant={isMobile ? 'caption' : 'body2'} 
                          sx={{ 
                            fontWeight: 600, 
                            color: 'text.secondary', 
                            mb: 0.5,
                            fontSize: { xs: '0.75rem', sm: '0.875rem' }
                          }}
                        >
                          Status
                        </Typography>
                        <Chip 
                          size="small" 
                          color={row.ACTSTATUS ? 'success' : 'default'} 
                          label={row.ACTSTATUS ? 'Active' : 'Inactive'} 
                          sx={{ 
                            fontWeight: 600,
                            borderRadius: 2,
                            minWidth: 60,
                            fontSize: { xs: '0.75rem', sm: '0.875rem' }
                          }} 
                        />
                      </Box>

                      {/* Action Button */}
                      <Box sx={{ 
                        minWidth: { xs: '100%', sm: 140 }, 
                        flex: '0 0 auto',
                        width: { xs: '100%', sm: 'auto' }
                      }}>
                        {fileUrl ? (
                          <Button 
                            variant="contained" 
                            color="secondary" 
                            href={fileUrl} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            fullWidth={isMobile}
                            sx={{ 
                              borderRadius: 2, 
                              fontWeight: 700,
                              py: { xs: 1.5, sm: 1 },
                              px: { xs: 3, sm: 2 },
                              fontSize: { xs: '0.875rem', sm: '0.875rem' },
                              background: 'linear-gradient(135deg, #bfa074 0%, #8d6748 100%)',
                              boxShadow: '0 4px 12px rgba(191,160,116,0.3)',
                              '&:hover': {
                                background: 'linear-gradient(135deg, #8d6748 0%, #bfa074 100%)',
                                boxShadow: '0 6px 20px rgba(191,160,116,0.4)',
                              }
                            }}
                          >
                            Open Document
                          </Button>
                        ) : (
                          <Button 
                            variant="outlined" 
                            disabled 
                            fullWidth={isMobile}
                            sx={{ 
                              borderRadius: 2,
                              py: { xs: 1.5, sm: 1 },
                              px: { xs: 3, sm: 2 },
                              fontSize: { xs: '0.875rem', sm: '0.875rem' },
                              borderColor: 'rgba(0,0,0,0.2)',
                              color: 'rgba(0,0,0,0.4)'
                            }}
                          >
                            Unavailable
                          </Button>
                        )}
                      </Box>
                    </Box>
                  </Box>
                );
              })}
            </Box>
          </Box>
        )}

        {/* Empty State */}
        {results.length === 0 && !loading && !error && (
          <Paper 
            sx={{ 
              p: { xs: 4, sm: 8 }, 
              textAlign: 'center', 
              borderRadius: { xs: 2, sm: 3 },
              background: 'rgba(255,248,238,0.85)',
              border: '2px dashed rgba(224,201,177,0.4)',
              backdropFilter: 'blur(12px)',
              boxShadow: '0 8px 32px rgba(141,103,72,0.08)',
              position: 'relative',
              zIndex: 1
            }}
          >
            <DescriptionIcon sx={{ fontSize: { xs: 48, sm: 64 }, color: 'primary.main', opacity: 0.3, mb: 2 }} />
            <Typography 
              variant={isMobile ? 'h6' : 'h6'} 
              color="text.secondary" 
              sx={{ mb: 1, fontWeight: 600 }}
            >
              No documents found
            </Typography>
            <Typography 
              variant={isMobile ? 'body2' : 'body1'} 
              sx={{ opacity: 0.7 }}
            >
              Enter a container number above to search for documents
            </Typography>
          </Paper>
        )}
      </Box>
    </DashboardLayout>
  );
};

export default DocumentsPage;

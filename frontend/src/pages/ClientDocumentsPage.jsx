import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Paper, 
  Typography, 
  TextField, 
  Button, 
  Grid, 
  Card, 
  CardContent, 
  Chip, 
  Divider, 
  IconButton,
  Alert,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  useMediaQuery
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import DescriptionIcon from '@mui/icons-material/Description';
import DownloadIcon from '@mui/icons-material/Download';
import BusinessIcon from '@mui/icons-material/Business';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PublicIcon from '@mui/icons-material/Public';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import DashboardLayout from '../shared/DashboardLayout';
import { apiBase } from '../utils/config.js';

// Using centralized apiBase from utils/config

function resolveFileUrl(path) {
  if (!path || path === 'OK' || path.trim() === '') return null;
  
  // If it's already a full URL, return as is
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  
  // If it's a relative path, construct the full URL
  // Assuming documents are served from the backend
  return `${apiBase}/documents/${encodeURIComponent(path)}`;
}

const ClientDocumentsPage = ({ user, onLogout }) => {
  const [documents, setDocuments] = useState([]);
  const [clientInfo, setClientInfo] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searched, setSearched] = useState(false);
  
  const isMobile = useMediaQuery('(max-width:600px)');
  const isTablet = useMediaQuery('(max-width:900px)');

  // Auto-search when component mounts
  useEffect(() => {
    if (user?.username) {
      handleSearch();
    }
  }, [user?.username]);

  const handleSearch = async () => {
    if (!user?.username) {
      setError('User not authenticated');
      return;
    }

    setLoading(true);
    setError(null);
    setSearched(true);

    try {
      const response = await fetch(`${apiBase}/api/docs/client?username=${encodeURIComponent(user.username)}`);
      const data = await response.json();
      
      if (data.success) {
        setDocuments(data.data || []);
        setClientInfo(data.clientInfo || {});
      } else {
        setError(data.message || 'Search failed');
        setDocuments([]);
        setClientInfo({});
      }
    } catch (err) {
      setError('Network error or server unreachable.');
      setDocuments([]);
      setClientInfo({});
    } finally {
      setLoading(false);
    }
  };

  const getDocumentStatus = (docPath, docStatus) => {
    if (docPath && docPath !== 'OK' && docPath.trim() !== '') {
      return { status: 'Available', color: 'success', icon: <DownloadIcon /> };
    }
    return { status: 'Not Available', color: 'default', icon: <DescriptionIcon /> };
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch {
      return dateString;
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
        {/* Hero Section */}
        <Paper 
          elevation={0}
          sx={{
            p: { xs: 2, sm: 3, md: 5 },
            mb: { xs: 3, sm: 5 },
            borderRadius: { xs: 2, sm: 3 },
            background: 'linear-gradient(135deg, #8d6748 0%, #bfa074 100%)',
            color: 'white',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
            backdropFilter: 'blur(12px)',
            boxShadow: '0 20px 60px 0 rgba(141,103,72,0.25)',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(0,0,0,0.1)',
              zIndex: 1
            },
            '&::after': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '4px',
              background: 'linear-gradient(90deg, #bfa074 0%, #8d6748 100%)',
            }
          }}
        >
          <Box sx={{ position: 'relative', zIndex: 2 }}>
            <Typography 
              variant={isMobile ? 'h4' : 'h3'} 
              fontWeight={900} 
              sx={{ 
                mb: { xs: 1, sm: 2 }, 
                letterSpacing: { xs: 1, sm: 2 },
                fontSize: { xs: '1.5rem', sm: '2rem', md: '2.5rem' }
              }}
            >
              Client Documents
            </Typography>
            <Typography 
              variant={isMobile ? 'body1' : 'h6'} 
              sx={{ 
                mb: { xs: 2, sm: 3 }, 
                opacity: 0.9, 
                fontWeight: 500,
                fontSize: { xs: '0.875rem', sm: '1rem' }
              }}
            >
              View and download your company's recent documents
            </Typography>
            
            {/* Client Info Cards */}
            {Object.keys(clientInfo).length > 0 && (
              <Grid container spacing={{ xs: 2, sm: 3 }} justifyContent="center" sx={{ mt: { xs: 2, sm: 4 } }}>
                <Grid item xs={12} sm={4}>
                  <Card sx={{ 
                    borderRadius: { xs: 2, sm: 3 }, 
                    bgcolor: 'rgba(255,255,255,0.15)', 
                    backdropFilter: 'blur(12px)', 
                    border: '1px solid rgba(255,255,255,0.2)',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: '0 12px 40px rgba(0,0,0,0.15)',
                    }
                  }}>
                    <CardContent sx={{ textAlign: 'center', p: { xs: 1.5, sm: 2 } }}>
                      <BusinessIcon sx={{ fontSize: { xs: 24, sm: 32 }, mb: 1, opacity: 0.8 }} />
                      <Typography 
                        variant={isMobile ? 'subtitle1' : 'h6'} 
                        fontWeight={700}
                        sx={{ fontSize: { xs: '0.875rem', sm: '1rem' } }}
                      >
                        {clientInfo.PARTY_NAME || 'N/A'}
                      </Typography>
                      <Typography 
                        variant={isMobile ? 'caption' : 'body2'} 
                        sx={{ opacity: 0.8, fontSize: { xs: '0.75rem', sm: '0.875rem' } }}
                      >
                        Party Name
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Card sx={{ 
                    borderRadius: { xs: 2, sm: 3 }, 
                    bgcolor: 'rgba(255,255,255,0.15)', 
                    backdropFilter: 'blur(12px)', 
                    border: '1px solid rgba(255,255,255,0.2)',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: '0 12px 40px rgba(0,0,0,0.15)',
                    }
                  }}>
                    <CardContent sx={{ textAlign: 'center', p: { xs: 1.5, sm: 2 } }}>
                      <PublicIcon sx={{ fontSize: { xs: 24, sm: 32 }, mb: 1, opacity: 0.8 }} />
                      <Typography 
                        variant={isMobile ? 'subtitle1' : 'h6'} 
                        fontWeight={700}
                        sx={{ fontSize: { xs: '0.875rem', sm: '1rem' } }}
                      >
                        {clientInfo.MARKET || 'N/A'}
                      </Typography>
                      <Typography 
                        variant={isMobile ? 'caption' : 'body2'} 
                        sx={{ opacity: 0.8, fontSize: { xs: '0.75rem', sm: '0.875rem' } }}
                      >
                        Market
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Card sx={{ 
                    borderRadius: { xs: 2, sm: 3 }, 
                    bgcolor: 'rgba(255,255,255,0.15)', 
                    backdropFilter: 'blur(12px)', 
                    border: '1px solid rgba(255,255,255,0.2)',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: '0 12px 40px rgba(0,0,0,0.15)',
                    }
                  }}>
                    <CardContent sx={{ textAlign: 'center', p: { xs: 1.5, sm: 2 } }}>
                      <LocationOnIcon sx={{ fontSize: { xs: 24, sm: 32 }, mb: 1, opacity: 0.8 }} />
                      <Typography 
                        variant={isMobile ? 'subtitle1' : 'h6'} 
                        fontWeight={700}
                        sx={{ fontSize: { xs: '0.875rem', sm: '1rem' } }}
                      >
                        {clientInfo.DESTINATION || 'N/A'}
                      </Typography>
                      <Typography 
                        variant={isMobile ? 'caption' : 'body2'} 
                        sx={{ opacity: 0.8, fontSize: { xs: '0.75rem', sm: '0.875rem' } }}
                      >
                        Destination
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            )}
          </Box>
        </Paper>

        {/* Search Controls */}
        <Paper 
          elevation={0}
          sx={{ 
            p: { xs: 2, sm: 3 }, 
            mb: { xs: 3, sm: 4 }, 
            borderRadius: { xs: 2, sm: 3 }, 
            bgcolor: 'rgba(255,248,238,0.85)', 
            border: '2px solid rgba(224,201,177,0.4)',
            backdropFilter: 'blur(12px)',
            boxShadow: '0 8px 32px rgba(141,103,72,0.12)',
            position: 'relative',
            zIndex: 1,
            overflow: 'hidden',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '4px',
              background: 'linear-gradient(90deg, #bfa074 0%, #8d6748 100%)',
            }
          }}
        >
          <Box sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: { xs: 1, sm: 2 }, 
            flexDirection: { xs: 'column', sm: 'row' },
            flexWrap: 'wrap' 
          }}>
            <Typography 
              variant={isMobile ? 'h6' : 'h6'} 
              fontWeight={700} 
              color="primary.main"
              sx={{ fontSize: { xs: '1rem', sm: '1.25rem' } }}
            >
              Search Documents
            </Typography>
            <Box sx={{ 
              flexGrow: 1, 
              minWidth: { xs: '100%', sm: 200 },
              width: { xs: '100%', sm: 'auto' }
            }}>
              <TextField
                fullWidth
                size="small"
                placeholder="Username (auto-filled from your session)"
                value={user?.username || ''}
                disabled
                sx={{ 
                  '& .MuiInputBase-root': { 
                    borderRadius: 2,
                    bgcolor: 'rgba(255,255,255,0.8)',
                    backdropFilter: 'blur(8px)',
                  } 
                }}
              />
            </Box>
            <Button
              variant="contained"
              onClick={handleSearch}
              disabled={loading || !user?.username}
              startIcon={loading ? <CircularProgress size={20} /> : <SearchIcon />}
              sx={{ 
                borderRadius: 2, 
                px: { xs: 3, sm: 4 }, 
                py: { xs: 1.5, sm: 1 },
                fontWeight: 700,
                width: { xs: '100%', sm: 'auto' },
                background: 'linear-gradient(135deg, #8d6748 0%, #bfa074 100%)',
                boxShadow: '0 4px 16px rgba(141,103,72,0.3)',
                '&:hover': { 
                  background: 'linear-gradient(135deg, #bfa074 0%, #8d6748 100%)',
                  boxShadow: '0 6px 20px rgba(141,103,72,0.4)',
                  transform: 'translateY(-1px)',
                },
                '&:disabled': {
                  background: 'linear-gradient(135deg, #ccc 0%, #999 100%)',
                  boxShadow: 'none',
                  transform: 'none',
                }
              }}
            >
              {loading ? 'Searching...' : 'Search'}
            </Button>
          </Box>
          
          {error && (
            <Alert 
              severity="error" 
              sx={{ 
                mt: { xs: 1, sm: 2 }, 
                borderRadius: 2, 
                bgcolor: 'rgba(244,67,54,0.1)',
                fontSize: { xs: '0.875rem', sm: '1rem' }
              }}
            >
              {error}
            </Alert>
          )}
        </Paper>

        {/* Results Section */}
        {searched && !loading && (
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
                Recent Documents
              </Typography>
              <Chip 
                label={`${documents.length} document${documents.length !== 1 ? 's' : ''} found`} 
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

            {documents.length > 0 ? (
              <TableContainer 
                component={Paper} 
                sx={{ 
                  borderRadius: { xs: 2, sm: 3 }, 
                  border: '2px solid rgba(224,201,177,0.4)',
                  bgcolor: 'rgba(255,248,238,0.85)',
                  backdropFilter: 'blur(12px)',
                  boxShadow: '0 8px 32px rgba(141,103,72,0.12)',
                  overflow: 'hidden'
                }}
              >
                <Table>
                  <TableHead>
                    <TableRow sx={{ bgcolor: 'rgba(245,245,245,0.8)' }}>
                      <TableCell sx={{ fontWeight: 700, borderRadius: 0 }}>PO Number</TableCell>
                      <TableCell sx={{ fontWeight: 700, borderRadius: 0 }}>Container</TableCell>
                      <TableCell sx={{ fontWeight: 700, borderRadius: 0 }}>Invoice</TableCell>
                      <TableCell sx={{ fontWeight: 700, borderRadius: 0 }}>Invoice Date</TableCell>
                      <TableCell sx={{ fontWeight: 700, borderRadius: 0 }}>Documents</TableCell>
                      <TableCell sx={{ fontWeight: 700, borderRadius: 0 }}>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {documents.map((row, idx) => {
                      const documents = [
                        { name: 'Invoice', path: row.INVOICE_DOC, status: row.INVOICE_DOC1, time: row.IN_ENTRY_TIME },
                        { name: 'Packing List', path: row.PL_DOC, status: row.PL_DOC1, time: row.PL_ENTRY_TIME },
                        { name: 'COO', path: row.COO_DOC, status: row.COO_DOC1, time: row.COO_ENTRY_TIME },
                        { name: 'Bill of Lading', path: row.BL_DOC, status: row.DRAFTBL_DOC1, time: row.BL_ENTRY_TIME },
                        { name: 'Original B/L', path: row.OBL_DOC, status: row.OBL_DOC1, time: row.OBL_ENTRY_TIME },
                        { name: 'Credit Note', path: row.CREDIT_NOTE, status: row.CREDIT_NOTE1, time: row.CREDIT_NOTE_TIME },
                        { name: 'Debit Note', path: row.DEBIT_NOTE, status: row.DEBIT_NOTE1, time: row.DEBIT_NOTE_TIME }
                      ];

                      // Add client-specific documents
                      if (row.ISF_FORM !== undefined) {
                        documents.push({ name: 'ISF Form', path: row.ISF_FORM, status: row.ISF_FORM1, time: null });
                      }
                      if (row.IS_ISFS_FORM !== undefined) {
                        documents.push({ name: 'IS-ISFS Form', path: row.IS_ISFS_FORM, status: row.IS_ISFS_FORM1, time: null });
                      }
                      if (row.LACEYACT_FORM !== undefined) {
                        documents.push({ name: 'Lacey Act Form', path: row.LACEYACT_FORM, status: row.LACEYACT_FORM1, time: null });
                      }
                      if (row.TENPTWO_FORM !== undefined) {
                        documents.push({ name: '10+2 Form', path: row.TENPTWO_FORM, status: row['10+2_FORM1'], time: null });
                      }
                      if (row.OBL2 !== undefined) {
                        documents.push({ name: 'OBL2', path: row.OBL2, status: row.OBL2_DOC1, time: null });
                      }
                      if (row.PL_XLSX !== undefined) {
                        documents.push({ name: 'PL Excel', path: row.PL_XLSX, status: row.PL_XLSX1, time: null });
                      }

                      return (
                        <TableRow 
                          key={idx} 
                          sx={{ 
                            '&:hover': { 
                              bgcolor: 'rgba(141,103,72,0.04)',
                              transition: 'background-color 0.2s'
                            },
                            '&:nth-of-type(even)': {
                              bgcolor: 'rgba(255,255,255,0.3)'
                            }
                          }}
                        >
                          <TableCell sx={{ fontWeight: 600, borderRadius: 0 }}>{row.PONO || '-'}</TableCell>
                          <TableCell sx={{ borderRadius: 0 }}>{row.CONTAINER_NOS || '-'}</TableCell>
                          <TableCell sx={{ borderRadius: 0 }}>{row.INVOICE_NO || '-'}</TableCell>
                          <TableCell sx={{ borderRadius: 0 }}>{formatDate(row.INVOICE_DATE)}</TableCell>
                          <TableCell sx={{ borderRadius: 0 }}>
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                              {documents.map((doc, docIdx) => {
                                const { status, color, icon } = getDocumentStatus(doc.path, doc.status);
                                return (
                                  <Box key={docIdx} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <Chip
                                      size="small"
                                      label={doc.name}
                                      color={color}
                                      sx={{ borderRadius: 2, fontWeight: 600, minWidth: 80 }}
                                    />
                                    <Chip
                                      size="small"
                                      label={status}
                                      color={color}
                                      variant="outlined"
                                      sx={{ borderRadius: 2, minWidth: 60 }}
                                    />
                                  </Box>
                                );
                              })}
                            </Box>
                          </TableCell>
                          <TableCell sx={{ borderRadius: 0 }}>
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                              {documents.map((doc, docIdx) => {
                                const fileUrl = resolveFileUrl(doc.path);
                                if (!fileUrl) return null;
                                
                                return (
                                  <Button
                                    key={docIdx}
                                    size="small"
                                    variant="outlined"
                                    href={fileUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    startIcon={<DownloadIcon />}
                                    sx={{ 
                                      borderRadius: 2, 
                                      fontSize: '0.75rem',
                                      py: 0.5,
                                      px: 1,
                                      minWidth: 'auto',
                                      borderColor: 'rgba(141,103,72,0.3)',
                                      color: 'primary.main',
                                      '&:hover': {
                                        borderColor: 'primary.main',
                                        bgcolor: 'rgba(141,103,72,0.05)',
                                      }
                                    }}
                                  >
                                    {doc.name}
                                  </Button>
                                );
                              })}
                            </Box>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </TableContainer>
            ) : (
              <Paper sx={{ 
                p: { xs: 3, sm: 4 }, 
                textAlign: 'center', 
                borderRadius: { xs: 2, sm: 3 }, 
                bgcolor: 'rgba(255,248,238,0.85)', 
                border: '2px solid rgba(224,201,177,0.4)',
                backdropFilter: 'blur(12px)',
                boxShadow: '0 8px 32px rgba(141,103,72,0.08)'
              }}>
                <DescriptionIcon sx={{ fontSize: { xs: 48, sm: 64 }, color: 'primary.main', opacity: 0.3, mb: 2 }} />
                <Typography 
                  variant={isMobile ? 'h6' : 'h6'} 
                  color="text.secondary" 
                  sx={{ mb: 1, fontWeight: 600 }}
                >
                  No documents found for the last 30 days
                </Typography>
                <Typography 
                  variant={isMobile ? 'body2' : 'body2'} 
                  color="text.secondary" 
                  sx={{ mt: 1, opacity: 0.7 }}
                >
                  Documents will appear here once they are processed and uploaded to the system.
                </Typography>
              </Paper>
            )}
          </Box>
        )}
      </Box>
    </DashboardLayout>
  );
};

export default ClientDocumentsPage;

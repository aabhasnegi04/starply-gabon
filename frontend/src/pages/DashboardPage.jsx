import React, { useState } from 'react';
import { apiBase } from '../utils/config.js';
import {
  Box,
  Typography,
  Button,
  Paper,
  Grid,
  Chip,
  TextField,
  CircularProgress,
  Avatar,
  useMediaQuery,
  IconButton,
  Card,
  CardContent,
  Divider,
  Alert,
  Snackbar,
  ToggleButtonGroup,
  ToggleButton
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import DescriptionIcon from '@mui/icons-material/Description';
import FolderIcon from '@mui/icons-material/Folder';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import BusinessIcon from '@mui/icons-material/Business';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import VisibilityIcon from '@mui/icons-material/Visibility';
import DownloadIcon from '@mui/icons-material/Download';
import ShareIcon from '@mui/icons-material/Share';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PeopleIcon from '@mui/icons-material/People';
import UploadIcon from '@mui/icons-material/Upload';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import DashboardLayout from '../shared/DashboardLayout';


function resolveFileUrl(path) {
  if (!path) return null;
  if (/^https?:\/\//i.test(path)) return path;
  return `${apiBase}${path.startsWith('/') ? '' : '/'}${path}`;
}

const DashboardPage = ({ user, onLogout }) => {
  const [query, setQuery] = useState('');
  const [searchType, setSearchType] = useState('container'); // container | invoice | po | draftbl
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [results, setResults] = useState([]);
  const [clientInfo, setClientInfo] = useState(null);
  const [toast, setToast] = useState({ open: false, message: '' });
  
  const isMobile = useMediaQuery('(max-width:600px)');
  const isTablet = useMediaQuery('(max-width:900px)');

  // Stats data for dashboard cards
  const statsData = [
    {
      title: 'Total Documents',
      value: '1,247',
      icon: <DescriptionIcon />,
      change: '+12%',
      changeType: 'positive',
      period: 'vs last month'
    },
    {
      title: 'Active Containers',
      value: '89',
      icon: <FolderIcon />,
      change: '+5%',
      changeType: 'positive',
      period: 'vs last month'
    },
    {
      title: 'Pending Reviews',
      value: '23',
      icon: <AccessTimeIcon />,
      change: '-8%',
      changeType: 'negative',
      period: 'vs last month'
    },
    {
      title: 'Completed',
      value: '1,124',
      icon: <CheckCircleIcon />,
      change: '+15%',
      changeType: 'positive',
      period: 'vs last month'
    }
  ];

  const placeholderMap = {
    container: 'Enter container number...',
    invoice: 'Enter invoice number...',
    po: 'Enter PO number...',
    draftbl: 'Enter Draft BL number...'
  };

  const buildUrl = () => {
    const q = encodeURIComponent(query.trim());
    if (searchType === 'container') {
      return `${apiBase}/api/docs/container?contno=${q}`;
    }
    const username = encodeURIComponent((user?.username || '').trim());
    if (!username) return null;
    if (searchType === 'invoice') return `${apiBase}/api/docs/invoice?invno=${q}&username=${username}`;
    if (searchType === 'po') return `${apiBase}/api/docs/po?pono=${q}&username=${username}`;
    if (searchType === 'draftbl') return `${apiBase}/api/docs/draftbl?draftbl=${q}&username=${username}`;
    return null;
  };

  const onSearch = async () => {
    if (!query.trim()) return;
    const url = buildUrl();
    if (!url) {
      setError('Username is required to search. Please log in again.');
      return;
    }
    setLoading(true);
    setError(null);
    setResults([]);
    setClientInfo(null);
    try {
      const res = await fetch(url);
      const data = await res.json();
      if (data.success) {
        const docs = data.data || [];
        setResults(docs);
        setClientInfo(data.clientInfo || null);
        setToast({ open: true, message: `Found ${docs.length} records` });
      } else {
        setError(data.message || 'Search failed');
      }
    } catch (e) {
      setError('Network error');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickSearch = (value) => {
    setQuery(value);
  };

  const handleFileAction = (action, fileUrl) => {
    if (action === 'view' && fileUrl) {
      window.open(fileUrl, '_blank');
    } else if (action === 'download' && fileUrl) {
      const link = document.createElement('a');
      link.href = fileUrl;
      link.download = '';
      link.click();
    }
  };

  // Extract file columns for client search results
  const getFilesFromRow = (row) => {
    const candidates = [
      ['Invoice', row.INVOICE_DOC],
      ['Packing List', row.PL_DOC],
      ['COO', row.COO_DOC],
      ['Draft BL', row.BL_DOC],
      ['OBL', row.OBL_DOC],
      ['OBL2', row.OBL2],
      ['Credit Note', row.CREDIT_NOTE],
      ['Debit Note', row.DEBIT_NOTE],
      ['PL Excel', row.PL_XLSX]
    ];
    return candidates
      .filter(([_, p]) => typeof p === 'string' && p.trim() !== '')
      .map(([label, p]) => ({ label, url: resolveFileUrl(p) }));
  };

  const quickSearchOptions = ['MAEU1234567', 'TGHU7654321', 'MSKU9876543'];

  // Recent documents removed (static placeholder previously)

  return (
    <DashboardLayout user={user} onLogout={onLogout}>
      <Box 
        sx={{ 
          maxWidth: 1400, 
          mx: 'auto', 
          mt: { xs: 1, sm: 2, md: 4 }, 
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
        {/* Welcome Section */}
        <Box sx={{ mb: 4, position: 'relative', zIndex: 1 }}>
          <Typography 
            variant={isMobile ? 'h4' : 'h3'} 
            fontWeight={900} 
            color="primary.main" 
            sx={{ mb: 1, letterSpacing: 1 }}
          >
            Welcome back, {user?.username || 'User'}
          </Typography>
          <Typography 
            variant={isMobile ? 'body1' : 'h6'} 
            color="secondary.main" 
            sx={{ fontWeight: 600 }}
          >
            Here's what's happening with your documents today
          </Typography>
        </Box>

        {/* Stats Cards */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'repeat(2, 1fr)',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(4, 1fr)'
            },
            gap: { xs: 2, sm: 3 },
            mb: 4,
            position: 'relative',
            zIndex: 1
          }}
        >
          {statsData.map((stat, index) => (
            <Box key={index}>
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 2, sm: 3 },
                  borderRadius: { xs: 3, sm: 4 },
                  overflow: 'hidden',
                  background: 'linear-gradient(135deg, rgba(255,248,238,0.92) 0%, rgba(245,236,215,0.88) 100%)',
                  boxShadow: '0 8px 32px rgba(141,103,72,0.15), 0 4px 16px rgba(141,103,72,0.1)',
                  border: '1px solid rgba(224,201,177,0.4)',
                  backdropFilter: 'blur(12px)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-3px)',
                    boxShadow: '0 12px 32px rgba(141,103,72,0.2)',
                  }
                }}
              >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                  <Box>
                    <Typography variant="body2" color="text.secondary" sx={{ opacity: 0.7 }}>
                      {stat.title}
                    </Typography>
                    <Typography variant={isMobile ? 'h5' : 'h4'} fontWeight={900} color="primary.main">
                      {stat.value}
                    </Typography>
                  </Box>
                  <Box sx={{ 
                    p: 1.5, 
                    borderRadius: '50%', 
                    bgcolor: 'rgba(245,236,215,0.5)',
                    color: 'primary.main'
                  }}>
                    {stat.icon}
                  </Box>
                </Box>
                <Divider sx={{ mb: 2, borderColor: 'rgba(224,201,177,0.3)' }} />
                <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center' }}>
                  {stat.change && (
                    <Box sx={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      mr: 1,
                      color: stat.changeType === 'positive' ? 'success.main' : 'error.main'
                    }}>
                      {stat.changeType === 'positive' ? <ArrowUpwardIcon fontSize="small" /> : <ArrowDownwardIcon fontSize="small" />}
                      <Typography variant="body2" component="span" sx={{ fontWeight: 600 }}>
                        {stat.change}
                      </Typography>
                    </Box>
                  )}
                  <Typography variant="body2" color="text.secondary">
                    {stat.period}
                  </Typography>
                </Typography>
              </Paper>
            </Box>
          ))}
        </Box>

        {/* Search Section */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 2, sm: 3, md: 4 },
            mb: 4,
            borderRadius: { xs: 2, sm: 3 },
            background: 'linear-gradient(135deg, rgba(255,248,238,0.92) 0%, rgba(245,236,215,0.88) 100%)',
            boxShadow: '0 8px 32px rgba(141,103,72,0.15), 0 4px 16px rgba(141,103,72,0.1)',
            border: '1px solid rgba(224,201,177,0.4)',
            backdropFilter: 'blur(12px)',
            position: 'relative',
            zIndex: 1
          }}
        >
          <Typography variant="h5" fontWeight={700} color="primary.main" sx={{ mb: 2 }}>
            Search Documents
          </Typography>

          <ToggleButtonGroup
            value={searchType}
            exclusive
            onChange={(_, val) => val && setSearchType(val)}
            size={isMobile ? 'small' : 'medium'}
            sx={{ mb: 2, flexWrap: 'wrap' }}
          >
            <ToggleButton value="container">Container</ToggleButton>
            <ToggleButton value="invoice">Invoice</ToggleButton>
            <ToggleButton value="po">PO</ToggleButton>
            <ToggleButton value="draftbl">Draft BL</ToggleButton>
          </ToggleButtonGroup>
          
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 2, mb: 3 }}>
            <Box sx={{ flex: 1, position: 'relative' }}>
              <TextField
                fullWidth
                placeholder={placeholderMap[searchType]}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && onSearch()}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    bgcolor: 'rgba(255,255,255,0.7)',
                    borderRadius: 2,
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                      borderColor: 'secondary.main',
                    },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: 'secondary.main',
                      borderWidth: 2,
                    },
                  },
                  '& .MuiInputBase-input': {
                    pl: 5,
                    py: 2,
                  }
                }}
              />
              <SearchIcon 
                sx={{ 
                  position: 'absolute', 
                  left: 16, 
                  top: '50%', 
                  transform: 'translateY(-50%)',
                  color: 'secondary.main',
                  zIndex: 1
                }} 
              />
            </Box>
            <Button
              variant="contained"
              onClick={onSearch}
              disabled={loading || !query.trim()}
              sx={{
                px: 4,
                py: 2,
                borderRadius: 2,
                fontWeight: 700,
                background: 'linear-gradient(135deg, #8d6748 0%, #bfa074 100%)',
                boxShadow: '0 4px 16px rgba(141,103,72,0.3)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #bfa074 0%, #8d6748 100%)',
                  boxShadow: '0 6px 20px rgba(141,103,72,0.4)',
                },
                minWidth: { xs: '100%', md: 'auto' }
              }}
            >
              {loading ? (
                <>
                  <CircularProgress size={20} sx={{ mr: 1, color: 'white' }} />
                  Searching...
                </>
              ) : (
                <>
                  <SearchIcon sx={{ mr: 1 }} />
                  Search
                </>
              )}
            </Button>
          </Box>

          {searchType === 'container' && (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, alignItems: 'center' }}>
              <Typography variant="body2" color="text.secondary" sx={{ opacity: 0.7 }}>
                Quick search:
              </Typography>
              {quickSearchOptions.map((option, index) => (
                <Chip
                  key={index}
                  label={option}
                  onClick={() => handleQuickSearch(option)}
                  sx={{
                    bgcolor: 'rgba(245,236,215,0.8)',
                    color: 'primary.main',
                    fontWeight: 600,
                    cursor: 'pointer',
                    '&:hover': {
                      bgcolor: 'rgba(224,201,177,0.8)',
                    }
                  }}
                />
              ))}
            </Box>
          )}
        </Paper>

        {/* Recent Documents removed (was static) */}

        {/* Search Results */}
        {results.length > 0 && (
          <Paper
            elevation={0}
            sx={{
              mt: 4,
              p: { xs: 2, sm: 3 },
              borderRadius: { xs: 2, sm: 3 },
              background: 'linear-gradient(135deg, rgba(255,248,238,0.92) 0%, rgba(245,236,215,0.88) 100%)',
              boxShadow: '0 8px 32px rgba(141,103,72,0.15), 0 4px 16px rgba(141,103,72,0.1)',
              border: '1px solid rgba(224,201,177,0.4)',
              backdropFilter: 'blur(12px)',
              position: 'relative',
              zIndex: 1
            }}
          >
            <Typography variant="h6" fontWeight={700} color="primary.main" sx={{ mb: 2 }}>
              Search Results ({results.length} records)
            </Typography>

            {clientInfo && (
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary">
                  Party: {clientInfo.PARTY_NAME || '—'} | Market: {clientInfo.MARKET || '—'} | Destination: {clientInfo.DESTINATION || '—'}
                </Typography>
              </Box>
            )}

            {results.map((row, idx) => {
              if (searchType === 'container') {
                const fileUrl = resolveFileUrl(row.DOCFILEPATH || row.DOCFILE || row.FILEPATH);
                return (
                  <Box key={idx} sx={{ p: { xs: 2, sm: 3 }, display: 'flex', alignItems: 'center', gap: { xs: 1, sm: 2 }, flexDirection: { xs: 'column', sm: 'row' }, ...(idx !== results.length - 1 && { borderBottom: '1px solid rgba(224,201,177,0.2)' }) }}>
                    <Box sx={{ flex: '1 1 auto' }}>
                      <Typography variant="body1" fontWeight={600} color="primary.main">
                        Document #{row.DOCUMENTNO || row.DOCUMENT_NUMBER || row.DOCNO || 'N/A'}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Container: {row.CONTNO || row.CONTAINERNO || row.CONTAINER || 'N/A'}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', gap: 1, minWidth: { xs: '100%', sm: 120 }, textAlign: { xs: 'center', sm: 'right' } }}>
                      {fileUrl ? (
                        <Button variant="contained" color="secondary" href={fileUrl} target="_blank" rel="noopener noreferrer" fullWidth={isMobile} sx={{ borderRadius: 2, fontWeight: 700 }}>
                          Open
                        </Button>
                      ) : (
                        <Button variant="outlined" disabled fullWidth={isMobile} sx={{ borderRadius: 2 }}>
                          Unavailable
                        </Button>
                      )}
                    </Box>
                  </Box>
                );
              }

              const files = getFilesFromRow(row);
              return (
                <Box key={idx} sx={{ p: { xs: 2, sm: 3 }, ...(idx !== results.length - 1 && { borderBottom: '1px solid rgba(224,201,177,0.2)' }) }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1 }}>
                    <Box>
                      <Typography variant="body1" fontWeight={700} color="primary.main">
                        PO: {row.PONO || '—'} | Invoice: {row.INVOICE_NO || '—'}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Containers: {row.CONTAINER_NOS || '—'} | Date: {row.INVOICE_DATE ? String(row.INVOICE_DATE).split('T')[0] : '—'}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                      {files.length > 0 ? (
                        files.map((f, i) => (
                          <Button key={i} size="small" variant="contained" color="secondary" href={f.url} target="_blank" rel="noopener noreferrer" sx={{ borderRadius: 2 }}>
                            {f.label}
                          </Button>
                        ))
                      ) : (
                        <Chip label="No files" size="small" />
                      )}
                    </Box>
                  </Box>
                </Box>
              );
            })}
          </Paper>
        )}

        {/* Error Display */}
        {error && (
          <Alert 
            severity="error" 
            sx={{ 
              mt: 2, 
              borderRadius: 2,
              bgcolor: 'rgba(255,248,238,0.9)',
              backdropFilter: 'blur(12px)'
            }}
          >
            {error}
          </Alert>
        )}

        {/* Toast Notification */}
        <Snackbar
          open={toast.open}
          autoHideDuration={3000}
          onClose={() => setToast({ open: false, message: '' })}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
          <Alert 
            severity="success" 
            sx={{ 
              borderRadius: 2,
              bgcolor: 'rgba(255,248,238,0.9)',
              backdropFilter: 'blur(12px)'
            }}
          >
            {toast.message}
          </Alert>
        </Snackbar>
      </Box>
    </DashboardLayout>
  );
};

export default DashboardPage;

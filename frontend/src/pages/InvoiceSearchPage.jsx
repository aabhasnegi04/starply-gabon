import React, { useState } from 'react';
import { apiBase } from '../utils/config.js';
import { Box, Paper, Typography, TextField, Button, Chip, Alert, CircularProgress, useMediaQuery } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import DashboardLayout from '../shared/DashboardLayout';


function resolveFileUrl(path) {
  if (!path || path === 'OK' || path.trim() === '') return null;
  if (/^https?:\/\//i.test(path)) return path;
  return `${apiBase}/documents/${encodeURIComponent(path)}`;
}

const InvoiceSearchPage = ({ user, onLogout }) => {
  const [invno, setInvno] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [results, setResults] = useState([]);
  const [clientInfo, setClientInfo] = useState(null);
  const isMobile = useMediaQuery('(max-width:600px)');

  const onSearch = async () => {
    if (!invno.trim() || !user?.username) return;
    setLoading(true);
    setError(null);
    setResults([]);
    setClientInfo(null);
    try {
      const url = `${apiBase}/api/docs/invoice?invno=${encodeURIComponent(invno.trim())}&username=${encodeURIComponent(user.username)}`;
      const res = await fetch(url);
      const data = await res.json();
      if (data.success) {
        setResults(data.data || []);
        setClientInfo(data.clientInfo || null);
      } else {
        setError(data.message || 'Search failed');
      }
    } catch (_) {
      setError('Network error');
    } finally {
      setLoading(false);
    }
  };

  const getFilesFromRow = (row) => {
    const pairs = [
      ['Invoice', row.INVOICE_DOC],
      ['Packing List', row.PL_DOC],
      ['COO', row.COO_DOC],
      ['Draft BL', row.BL_DOC],
      ['OBL', row.OBL_DOC],
      ['OBL2', row.OBL2],
      ['Credit Note', row.CREDIT_NOTE],
      ['Debit Note', row.DEBIT_NOTE],
      ['PL Excel', row.PL_XLSX],
      ['ISF Form', row.ISF_FORM],
      ['IS-ISFS Form', row.IS_ISFS_FORM],
      ['Lacey Act Form', row.LACEYACT_FORM],
      ['10+2 Form', row.TENPTWO_FORM],
    ];
    return pairs
      .filter(([_, p]) => typeof p === 'string' && p.trim() !== '')
      .map(([label, p]) => ({ label, url: resolveFileUrl(p) }));
  };

  return (
    <DashboardLayout user={user} onLogout={onLogout}>
      <Box sx={{ maxWidth: 1200, mx: 'auto', mt: { xs: 2, md: 4 }, px: { xs: 1, sm: 2 } }}>
        <Paper sx={{ p: { xs: 2, sm: 3 }, mb: 3 }}>
          <Typography variant="h5" fontWeight={800} color="primary.main" sx={{ mb: 2 }}>
            Search by Invoice
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, flexDirection: { xs: 'column', sm: 'row' } }}>
            <TextField fullWidth placeholder="Invoice number" value={invno} onChange={(e) => setInvno(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && onSearch()} />
            <Button variant="contained" onClick={onSearch} disabled={loading || !invno.trim()} startIcon={<SearchIcon />}>
              {loading ? 'Searching...' : 'Search'}
            </Button>
          </Box>
          {error && (<Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>)}
        </Paper>

        {clientInfo && (
          <Paper sx={{ p: 2, mb: 2 }}>
            <Typography variant="body2" color="text.secondary">
              Party: {clientInfo.PARTY_NAME || '—'} | Market: {clientInfo.MARKET || '—'} | Destination: {clientInfo.DESTINATION || '—'}
            </Typography>
          </Paper>
        )}

        {results.map((row, idx) => (
          <Paper key={idx} sx={{ p: { xs: 2, sm: 3 }, mb: 2 }}>
            <Typography fontWeight={700} color="primary.main">
              PO: {row.PONO || '—'} | Invoice: {row.INVOICE_NO || invno}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              Containers: {row.CONTAINER_NOS || '—'} | Date: {row.INVOICE_DATE ? String(row.INVOICE_DATE).split('T')[0] : '—'}
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              {(() => {
                const files = getFilesFromRow(row);
                return files.length > 0 ? files.map((f, i) => (
                  <Button key={i} size="small" variant="contained" color="secondary" href={f.url} target="_blank" rel="noopener noreferrer">
                    {f.label}
                  </Button>
                )) : <Chip label="No files" size="small" />;
              })()}
            </Box>
          </Paper>
        ))}
      </Box>
    </DashboardLayout>
  );
};

export default InvoiceSearchPage;

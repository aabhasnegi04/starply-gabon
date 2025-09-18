import React, { useEffect, useState } from 'react';
import { apiBase } from '../utils/config';
import { Dialog, TextField, Button, IconButton, Typography, Box, CircularProgress, InputAdornment, Divider, MenuItem, Link, useMediaQuery } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';

const HEADER_FONT = 'Montserrat, Merriweather, Roboto, Arial, sans-serif';

const LoginModal = ({ open, onClose, onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const isMobile = useMediaQuery('(max-width:600px)');

  useEffect(() => {}, []);

  const handleLogin = async () => {
    if (!username || !password) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${apiBase}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (data.success) {
        setUsername('');
        setPassword('');
        setError(null);
        setLoading(false);
        onLogin({
          ...data.user,
        });
        onClose();
      } else {
        setError(data.message || 'Login failed.');
        setLoading(false);
      }
    } catch (err) {
    	setError('Network error. Please try again.');
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleLogin();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      fullScreen={isMobile}
      PaperProps={{
        sx: {
          width: { xs: '100%', sm: 880 },
          height: { xs: '100dvh', sm: 'auto' },
          maxHeight: '100dvh',
          borderRadius: { xs: 0, sm: 3 },
          bgcolor: { xs: 'transparent', sm: 'background.paper' },
          backgroundImage: {
            xs: 'linear-gradient(135deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.25) 100%), url(/login_picture.jpg)',
            sm: 'none',
          },
          backgroundSize: { xs: 'cover', sm: 'auto' },
          backgroundPosition: { xs: 'center', sm: 'initial' },
          position: 'relative',
          boxShadow: { xs: 'none', sm: '0 24px 72px rgba(0,0,0,0.28)' },
          overflow: { xs: 'auto', sm: 'hidden' },
          fontFamily: HEADER_FONT,
        },
      }}
    >
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, minHeight: { xs: '100dvh', md: 560 }, alignItems: { xs: 'center', md: 'stretch' }, justifyContent: { xs: 'center', md: 'flex-start' }, p: { xs: 2, md: 0 } }}>
        {/* Visual panel (top on mobile, left on desktop) */}
        <Box
          sx={{
            width: { xs: '100%', md: '48%' },
            height: { xs: 120, md: 'auto' },
            display: { xs: 'none', md: 'block' },
            backgroundImage: `url(/login_picture.jpg)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            position: 'relative',
            fontFamily: HEADER_FONT,
          }}
        >
          <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.15) 100%)' }} />
          <Box sx={{ position: 'absolute', bottom: 16, left: 16, right: 16, color: '#fff', display: { xs: 'none', md: 'block' } }}>
            <Typography variant="subtitle2" sx={{ opacity: 0.9, fontFamily: HEADER_FONT }}>
              Secure portal access
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 800, letterSpacing: 0.5, fontFamily: HEADER_FONT }}>
              Welcome back to Star Ply Gabon
            </Typography>
          </Box>
        </Box>

        {/* Form panel */}
        <Box sx={{ flex: { xs: '0 0 auto', md: 1 }, p: { xs: 2, sm: 3, md: 4 }, display: 'flex', flexDirection: 'column', fontFamily: HEADER_FONT,
          bgcolor: { xs: 'rgba(255,255,255,0.9)', md: 'transparent' },
          borderRadius: { xs: 2, md: 0 },
          width: { xs: '100%', md: 'auto' },
          maxWidth: { xs: 460, md: 'none' },
          mx: { xs: 'auto', sm: 0 },
          my: { xs: 0, sm: 0 }
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
            <ButtonLink onClick={onClose}>Back to home</ButtonLink>
            <IconButton onClick={onClose} size="large">
              <CloseIcon />
            </IconButton>
          </Box>

          <Typography variant="h5" color="primary.main" sx={{ fontWeight: 900, mb: 0.5, fontFamily: HEADER_FONT }}>
            Sign in
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2, fontFamily: HEADER_FONT }}>
            Access your dashboard and documents
          </Typography>

          <Divider sx={{ mb: 2, display: { xs: 'none', sm: 'block' } }} />

          <Box display="flex" flexDirection="column" gap={1.5}>
            <TextField
              label="Username"
              variant="outlined"
              value={username}
              onChange={e => setUsername(e.target.value)}
              onKeyDown={handleKeyDown}
              fullWidth
              autoFocus
              size="medium"
              InputProps={{ sx: { borderRadius: 2, fontFamily: HEADER_FONT } }}
              InputLabelProps={{ sx: { fontFamily: HEADER_FONT } }}
            />
            <TextField
              label="Password"
              variant="outlined"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={e => setPassword(e.target.value)}
              onKeyDown={handleKeyDown}
              fullWidth
              size="medium"
              InputProps={{
                sx: { borderRadius: 2, fontFamily: HEADER_FONT },
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(v => !v)} edge="end">
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                )
              }}
              InputLabelProps={{ sx: { fontFamily: HEADER_FONT } }}
            />
            {error && <Typography color="error" fontWeight={600} sx={{ fontFamily: HEADER_FONT }}>{error}</Typography>}
          </Box>

          <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box />
            <Link component="button" underline="hover" sx={{ color: 'text.secondary', fontFamily: HEADER_FONT }} onClick={() => {}}>
              Forgot password?
            </Link>
          </Box>

          <Button
            onClick={handleLogin}
            variant="contained"
            color="primary"
            fullWidth
            disabled={loading || !username || !password}
            sx={{ mt: 2, fontWeight: 800, fontSize: '1rem', height: 48, borderRadius: 999, fontFamily: HEADER_FONT }}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : 'Login to dashboard'}
          </Button>

          <Typography variant="caption" color="text.secondary" sx={{ mt: 2, textAlign: 'center', fontFamily: HEADER_FONT }}>
            By signing in you agree to our Terms of Service and Privacy Policy.
          </Typography>
        </Box>
      </Box>
    </Dialog>
  );
};

function ButtonLink({ children, onClick }) {
  return (
    <Link component="button" onClick={onClick} underline="hover" sx={{ color: 'text.secondary', fontSize: 14, fontFamily: HEADER_FONT }}>
      {children}
    </Link>
  );
}

export default LoginModal;
import { useState } from 'react';
import axios from 'axios';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Snackbar from '@mui/material/Snackbar';
import Carlist from './Carlist';

const API_URL = (
  import.meta.env.VITE_API_URL || 'http://13.239.41.0:8085'
).replace(/\/+$/, '');

type User = {
  username: string;
  password: string;
};

const emptyUser: User = {
  username: '',
  password: '',
};

function extractRoleFromToken(rawToken: string): string {
  try {
    const cleanToken = rawToken.replace(/^Bearer\s+/i, '').trim();
    const payloadPart = cleanToken.split('.')[1];
    if (!payloadPart) return 'USER';

    const base64 = payloadPart.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );

    const parsed = JSON.parse(jsonPayload);
    return parsed.role || 'USER';
  } catch {
    return 'USER';
  }
}

function getInitialAuthState(): boolean {
  const token = sessionStorage.getItem('jwt');
  return typeof token === 'string' && token.trim().length > 0;
}

function Login() {
  const [user, setUser] = useState<User>(emptyUser);
  const [isAuthenticated, setAuth] = useState<boolean>(getInitialAuthState);
  const [open, setOpen] = useState(false);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setUser({
      ...user,
      [event.target.name]: event.target.value,
    });
  };

  const handleLogin = () => {
    if (!user.username.trim() || !user.password.trim()) {
      setOpen(true);
      return;
    }

    axios
      .post(`${API_URL}/login`, user, {
        headers: { 'Content-Type': 'application/json' },
      })
      .then((res) => {
        const jwtToken = res.headers.authorization;
        if (jwtToken && jwtToken.trim().length > 0) {
          const role = extractRoleFromToken(jwtToken);
          sessionStorage.setItem('jwt', jwtToken);
          sessionStorage.setItem('role', role);
          setAuth(true);
        } else {
          setOpen(true);
        }
      })
      .catch(() => setOpen(true));
  };

  const handleLogout = () => {
    setAuth(false);
    setUser(emptyUser);
    sessionStorage.removeItem('jwt');
    sessionStorage.removeItem('role');
  };

  if (isAuthenticated) {
    return <Carlist logout={handleLogout} />;
  }

  return (
    <Box
      sx={{
        minHeight: 'calc(100vh - 64px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        px: 2,
      }}
    >
      <Paper elevation={3} sx={{ p: 4, width: '100%', maxWidth: 380, borderRadius: 2 }}>
        <Stack spacing={2.5}>
          <Typography variant="h5" sx={{ fontWeight: 600, textAlign: 'center' }}>
            Sign in
          </Typography>
          <TextField
            name="username"
            label="Username"
            size="small"
            fullWidth
            value={user.username}
            onChange={handleChange}
          />
          <TextField
            type="password"
            name="password"
            label="Password"
            size="small"
            fullWidth
            value={user.password}
            onChange={handleChange}
          />
          <Button
            variant="contained"
            size="large"
            fullWidth
            onClick={handleLogin}
          >
            Login
          </Button>
          <Typography variant="caption" color="text.secondary" sx={{ textAlign: 'center' }}>
            Demo credentials from lab: admin / admin or user / user
          </Typography>
        </Stack>
      </Paper>

      <Snackbar
        open={open}
        autoHideDuration={3000}
        onClose={() => setOpen(false)}
        message="Login failed: Check your username and password"
      />
    </Box>
  );
}

export default Login;
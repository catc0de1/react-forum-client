import { Link as RouterLink } from 'react-router-dom';

// mui
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';

function Navbar() {
  return (
    <AppBar
      position="fixed"
      elevation={8}
      sx={{
        bgcolor: '#001146',
        zIndex: (theme) => theme.zIndex.drawer + 1,
      }}
    >
      <Toolbar
        sx={{
          px: '52px',
          py: '20px',
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <Typography
          component={RouterLink}
          to="/"
          sx={{
            textDecoration: 'none',
            color: 'white',
            fontWeight: 'bold',
            fontSize: '1.25rem',
          }}
        >
          Kita Rehat Sejenak
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Button
            sx={{
              mr: '40px',
              color: '#ef4444',
              '&:hover': {
                color: '#dc2626',
                backgroundColor: 'transparent',
              },
            }}
          >
            Logout
          </Button>

          <Button
            sx={{
              color: 'white',
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,0.08)',
              },
            }}
          >
            Account
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;

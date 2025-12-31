import { Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';

// mui
import Box from '@mui/material/Box';

function MainLayout() {
  return (
    <>
      <Navbar />

      <Box
        component="main"
        sx={(theme) => ({
          paddingTop: '50px',
          paddingInline: '30px',
          [theme.breakpoints.up('md')]: {
            paddingInline: '40px',
          },
          [theme.breakpoints.up('lg')]: {
            marginLeft: '120px',
          },
        })}
      >
        <Outlet />
      </Box>

      <Box component="footer" />
    </>
  );
}

export default MainLayout;

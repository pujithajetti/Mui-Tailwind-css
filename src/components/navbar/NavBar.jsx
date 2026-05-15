
import * as React from 'react';

import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';

import MenuIcon from '@mui/icons-material/Menu';

const pages = [
  'Home',
  'Highlights',
  'About',
  'Services',
  'Technology Towers',
  'Team',
  'Testimonials',
  'Contact',
];

function NavBar() {
  const [anchorElNav, setAnchorElNav] = React.useState(null);

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        top: 0,
        left: 0,
        right: 0,
        background: 'transparent',
        boxShadow: 'none',
        py: 1.5,
        zIndex: 999,
      }}
    >
      <Container maxWidth="xl">

        <Box
          sx={{
            background: 'rgba(10, 31, 68, 0.75)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(37, 99, 235, 0.25)',
            borderRadius: '18px',
            px: 3,
          }}
        >

          <Toolbar disableGutters>
            <Box
              sx={{
                display: { xs: 'flex', md: 'none' },
                alignItems: 'center',
                width: '100%',
              }}
            >
              <IconButton
                size="large"
                edge="start"
                onClick={handleOpenNavMenu}
              >
                <MenuIcon sx={{ color: '#FFFFFF' }} />
              </IconButton>

              <Typography
                variant="h6"
                component="a"
                href="/"
                sx={{
                  ml: 1,
                  fontWeight: 700,
                  color: '#FFFFFF',
                  textDecoration: 'none',
                  flexGrow: 1,
                }}
              >
                Aventrix
              </Typography>

              <Menu
                anchorEl={anchorElNav}
                open={Boolean(anchorElNav)}
                onClose={handleCloseNavMenu}

                anchorOrigin={{
                  vertical: 'bottom',
                  horizontal: 'left',
                }}

                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'left',
                }}

                PaperProps={{
                  sx: {
                    mt: 1.5,
                    backgroundColor: '#0A1F44',
                    color: '#FFFFFF',
                    borderRadius: '12px',
                    minWidth: '220px',
                    border: '1px solid rgba(255,255,255,0.1)',
                  },
                }}

                sx={{
                  display: { xs: 'block', md: 'none' },
                }}
              >
                {pages.map((page) => (
                  <MenuItem
                    key={page}
                    onClick={handleCloseNavMenu}
                    sx={{
                      py: 1.5,

                      '&:hover': {
                        backgroundColor: 'rgba(59,130,246,0.2)',
                      },
                    }}
                  >
                    <Typography
                      sx={{
                        fontWeight: 500,
                      }}
                    >
                      {page}
                    </Typography>
                  </MenuItem>
                ))}
              </Menu>
            </Box>
            <Box
              sx={{
                display: { xs: 'none', md: 'flex' },
                alignItems: 'center',
                width: '100%',
              }}
            >

              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  flexGrow: 1,
                }}
              >
                <Box
                  component="img"
                  src="/assets/logo.jpg"
                  alt="Aventrix Logo"
                  sx={{
                    height: 55,
                    width: 'auto',
                    mr: 1.5,
                    borderRadius: '10px',
                  }}
                />

                <Typography
                  variant="h6"
                  component="a"
                  href="/"
                  sx={{
                    fontWeight: 800,
                    fontSize: '30px',
                    color: '#FFFFFF',
                    textDecoration: 'none',
                    letterSpacing: '.05rem',
                  }}
                >
                  Aventrix
                </Typography>
              </Box>
              <Box
                sx={{
                  display: 'flex',
                  gap: 1,
                  alignItems: 'center',
                }}
              >
                {pages.map((page) => (
                  <Button
                    key={page}
                    onClick={handleCloseNavMenu}
                    sx={{
                      color: '#E5E7EB',
                      textTransform: 'capitalize',
                      fontWeight: 600,
                      fontSize: '15px',
                      px: 2,
                      borderRadius: '10px',
                      transition: 'all 0.3s ease',

                      '&:hover': {
                        backgroundColor: 'rgba(37, 99, 235, 0.12)',
                        color: '#3B82F6',
                      },
                    }}
                  >
                    {page}
                  </Button>
                ))}
              </Box>

            </Box>

          </Toolbar>
        </Box>

      </Container>
    </AppBar>
  );
}

export default NavBar;


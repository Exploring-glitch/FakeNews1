import { useState } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import MenuIcon from '@mui/icons-material/Menu';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import { Brand } from './Brand';
import { ProfileMenu } from './ProfileMenu';
import { ThemeToggle } from './ThemeToggle';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'News', href: '#news' },
  { label: 'History', href: '#history' },
];

function NavLink({ item, active, onSelect }) {
  return (
    <ButtonBase
      component="a"
      href={item.href}
      onClick={(event) => {
        // Sections are added in the next pass; keep the bar self-contained.
        event.preventDefault();
        onSelect(item.label);
      }}
      aria-current={active ? 'page' : undefined}
      sx={{
        position: 'relative',
        px: 1.5,
        py: 1,
        borderRadius: 1,
        fontSize: '0.875rem',
        fontWeight: active ? 600 : 500,
        color: active ? 'text.primary' : 'text.secondary',
        transition: 'color 160ms ease',
        '&::after': {
          content: '""',
          position: 'absolute',
          left: 12,
          right: 12,
          bottom: 6,
          height: 2,
          borderRadius: 2,
          backgroundColor: 'primary.main',
          transform: active ? 'scaleX(1)' : 'scaleX(0)',
          transformOrigin: 'center',
          transition: 'transform 180ms ease, opacity 180ms ease',
        },
        '&:hover': {
          color: 'text.primary',
          '&::after': {
            transform: 'scaleX(1)',
            opacity: active ? 1 : 0.35,
          },
        },
        '&:focus-visible': {
          outline: '2px solid',
          outlineColor: 'action.focus',
          outlineOffset: 2,
        },
      }}
    >
      {item.label}
    </ButtonBase>
  );
}

export function Navbar() {
  const [activeItem, setActiveItem] = useState('Home');
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobile = () => setMobileOpen(false);

  return (
    <AppBar position="sticky" component="header">
      <Container maxWidth="lg" disableGutters>
        <Toolbar
          disableGutters
          sx={{
            minHeight: { xs: 64, md: 72 },
            px: { xs: 2, sm: 3 },
            gap: { xs: 1.5, md: 2.5 },
          }}
        >
          <Brand onClick={() => setActiveItem('Home')} />

          <Box sx={{ flexGrow: 1 }} />

          <Stack
            component="nav"
            aria-label="Primary"
            direction="row"
            spacing={0.5}
            sx={{
              display: { xs: 'none', md: 'flex' },
              alignItems: 'center',
            }}
          >
            {navItems.map((item) => (
              <NavLink
                key={item.label}
                item={item}
                active={activeItem === item.label}
                onSelect={setActiveItem}
              />
            ))}
          </Stack>

          <Divider
            orientation="vertical"
            flexItem
            sx={{ display: { xs: 'none', md: 'block' }, my: 2.25 }}
          />

          <ThemeToggle />

          <Divider
            orientation="vertical"
            flexItem
            sx={{ display: { xs: 'none', md: 'block' }, my: 2.25 }}
          />

          <Box sx={{ display: { xs: 'none', md: 'block' } }}>
            <ProfileMenu />
          </Box>

          <IconButton
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
            sx={{
              display: { xs: 'inline-flex', md: 'none' },
              width: 38,
              height: 38,
              border: '1px solid',
              borderColor: 'divider',
              color: 'text.secondary',
              '&:hover': {
                color: 'primary.main',
                borderColor: 'primary.main',
                backgroundColor: 'action.hover',
              },
              '&:focus-visible': {
                outline: '2px solid',
                outlineColor: 'action.focus',
                outlineOffset: 2,
              },
            }}
          >
            <MenuIcon fontSize="small" />
          </IconButton>
        </Toolbar>
      </Container>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={closeMobile}
        slotProps={{
          paper: {
            sx: {
              width: 288,
              p: 2,
              borderLeft: '1px solid',
              borderColor: 'divider',
            },
          },
        }}
      >
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          sx={{ mb: 2 }}
        >
          <Brand onClick={closeMobile} />
          <IconButton
            aria-label="Close navigation menu"
            onClick={closeMobile}
            size="small"
            sx={{ color: 'text.secondary' }}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </Stack>

        <Divider sx={{ mb: 2 }} />

        <Stack component="nav" aria-label="Mobile" spacing={0.5}>
          {navItems.map((item) => {
            const active = activeItem === item.label;

            return (
              <ButtonBase
                key={item.label}
                component="a"
                href={item.href}
                onClick={(event) => {
                  event.preventDefault();
                  setActiveItem(item.label);
                  closeMobile();
                }}
                aria-current={active ? 'page' : undefined}
                sx={{
                  justifyContent: 'flex-start',
                  px: 1.5,
                  py: 1.25,
                  borderRadius: 2,
                  fontSize: '0.9375rem',
                  fontWeight: active ? 600 : 500,
                  color: active ? 'text.primary' : 'text.secondary',
                  backgroundColor: active ? 'action.selected' : 'transparent',
                  transition: 'color 160ms ease, background-color 160ms ease',
                  '&:hover': { backgroundColor: 'action.hover' },
                  '&:focus-visible': {
                    outline: '2px solid',
                    outlineColor: 'action.focus',
                    outlineOffset: 2,
                  },
                }}
              >
                {item.label}
              </ButtonBase>
            );
          })}
        </Stack>

        <Box sx={{ flexGrow: 1 }} />

        <Divider sx={{ mb: 1.5 }} />
        <ProfileMenu showDetails />
      </Drawer>
    </AppBar>
  );
}

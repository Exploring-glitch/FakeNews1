import { useState } from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import { Brand } from './Brand';
import { ProfileMenu } from './ProfileMenu';
import { ThemeToggle } from './ThemeToggle';

export const navItems = [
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

          <ProfileMenu />
        </Toolbar>
      </Container>
    </AppBar>
  );
}

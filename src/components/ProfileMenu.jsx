import { useState } from 'react';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import LogoutOutlinedIcon from '@mui/icons-material/LogoutOutlined';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Divider from '@mui/material/Divider';
import ListItemIcon from '@mui/material/ListItemIcon';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Typography from '@mui/material/Typography';

const user = {
  name: 'Guest',
  initials: 'G',
};

export function ProfileMenu({ compact = false, showDetails = false }) {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleOpen = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  return (
    <>
      <ButtonBase
        onClick={handleOpen}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Open profile menu"
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          py: 0.5,
          pl: 0.75,
          pr: compact ? 0.75 : 0.5,
          borderRadius: 2,
          transition: 'background-color 160ms ease',
          '&:hover': { backgroundColor: 'action.hover' },
          '&:focus-visible': {
            outline: '2px solid',
            outlineColor: 'action.focus',
            outlineOffset: 2,
          },
        }}
      >
        <Avatar sx={{ width: 30, height: 30 }}>{user.initials}</Avatar>
        <Box
          sx={{
            display: compact
              ? 'none'
              : showDetails
                ? 'block'
                : { xs: 'none', sm: 'block' },
            textAlign: 'left',
          }}
        >
          <Typography
            sx={{
              fontSize: '0.8125rem',
              fontWeight: 500,
              lineHeight: 1.25,
              color: 'text.primary',
            }}
          >
            {user.name}
          </Typography>
          <Typography
            sx={{
              fontSize: '0.6875rem',
              lineHeight: 1.25,
              color: 'text.secondary',
            }}
          >
            Profile
          </Typography>
        </Box>
        <ExpandMoreIcon
          sx={{
            fontSize: 18,
            color: 'text.secondary',
            transition: 'transform 160ms ease',
            transform: open ? 'rotate(180deg)' : 'none',
          }}
        />
      </ButtonBase>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{
          paper: { sx: { minWidth: 190, mt: 1 } },
          list: { 'aria-label': 'Profile menu' },
        }}
      >
        <MenuItem onClick={handleClose}>
          <ListItemIcon sx={{ color: 'text.secondary' }}>
            <PersonOutlinedIcon fontSize="small" />
          </ListItemIcon>
          Profile
        </MenuItem>
        <MenuItem onClick={handleClose}>
          <ListItemIcon sx={{ color: 'text.secondary' }}>
            <SettingsOutlinedIcon fontSize="small" />
          </ListItemIcon>
          Settings
        </MenuItem>
        <Divider sx={{ my: 0.5 }} />
        <MenuItem onClick={handleClose}>
          <ListItemIcon sx={{ color: 'text.secondary' }}>
            <LogoutOutlinedIcon fontSize="small" />
          </ListItemIcon>
          Sign out
        </MenuItem>
      </Menu>
    </>
  );
}

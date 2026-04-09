import { AppBar, IconButton, Stack, Toolbar, useTheme, Link as MuiLink } from '@mui/material';
import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ColorModeContext } from './Thema';
import IconifyIcon from 'components/base/IconifyIcon';
import AccountMenu from './AccountMenu';
import OutlinedBadge from 'components/styled/OutlinedBadge';
import { rootPaths } from 'routes/paths';
import Logo from 'components/icons/common/Logo';
import ElevationScroll from './ElevationScroll';
import Notification from 'components/icons/appbar/Notification';

interface TopBarProps {
  drawerWidth: number;
  onHandleDrawerToggle: () => void;
}

const TopBar = ({ drawerWidth, onHandleDrawerToggle }: TopBarProps) => {
  const theme = useTheme();
  const { toggleColorMode } = useContext(ColorModeContext);
  const isDark = theme.palette.mode === 'dark';

  return (
    <ElevationScroll>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          width: { md: `calc(100% - ${drawerWidth + 1}px)` },
          ml: { sm: `${drawerWidth}px` },
          bgcolor: isDark ? 'background.default' : 'background.paper',
          color: 'text.primary',
          borderBottom: `1px solid ${theme.palette.divider}`,
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          {/* GRUP KIRI: Logo & Hamburger (Hanya Mobile) */}
          <Stack
            direction="row"
            alignItems="center"
            columnGap={{ xs: 1, sm: 2 }}
            sx={{ display: { md: 'none' } }}
          >
            <MuiLink component={Link} to={rootPaths.root}>
              <IconButton color="inherit" aria-label="logo">
                <Logo sx={{ fontSize: 27 }} />
              </IconButton>
            </MuiLink>

            <IconButton color="inherit" aria-label="open drawer" onClick={onHandleDrawerToggle}>
              <IconifyIcon icon="mdi:hamburger-menu" />
            </IconButton>
          </Stack>

          {/* GRUP KANAN: Theme Toggle, Notif, User */}
          <Stack
            direction="row"
            alignItems="center"
            columnGap={{ xs: 1, sm: 2, md: 3 }}
            sx={{ ml: 'auto' }}
          >
            {/* TOMBOL GANTI TEMA */}
            <IconButton onClick={toggleColorMode} color="inherit">
              <IconifyIcon
                icon={isDark ? 'solar:sun-bold-duotone' : 'solar:moon-bold-duotone'}
                width={24}
              />
            </IconButton>

            <IconButton aria-label="notifications" color="inherit">
              <OutlinedBadge badgeContent=" " color="error" variant="dot" overlap="circular">
                <Notification />
              </OutlinedBadge>
            </IconButton>

            <AccountMenu />
          </Stack>
        </Toolbar>
      </AppBar>
    </ElevationScroll>
  );
};

export default TopBar;

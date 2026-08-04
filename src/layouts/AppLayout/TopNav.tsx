import { useState, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Badge from '@mui/material/Badge';
import Avatar from '@mui/material/Avatar';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Divider from '@mui/material/Divider';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import MenuIcon from '@mui/icons-material/Menu';
import GridViewIcon from '@mui/icons-material/GridView';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import InputBase from '@mui/material/InputBase';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import CloseIcon from '@mui/icons-material/Close';

import { ROUTES } from '@/routes/paths';
import { useAppSelector, useAppDispatch } from '@/store';
import { logoutThunk } from '@/store/slices/authSlice';
import { useThemeMode } from '@/theme';

const NAV_LINKS = [
  { label: 'My Orders', path: ROUTES.ORDERS },
  { label: 'My Wishlist', path: ROUTES.WISHLIST },
  { label: 'My Writers', path: ROUTES.CATALOGUE },
];

export default function TopNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const cartItems = useAppSelector((s) => s.cart.items);
  const { user, isAuthenticated } = useAppSelector((s) => s.auth);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const { mode, toggleTheme } = useThemeMode();

  const searchInputRef = useRef<HTMLInputElement>(null);
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSearchOpen = () => {
    setSearchExpanded(true);
    setTimeout(() => searchInputRef.current?.focus(), 50);
  };
  const handleSearchClose = () => { setSearchExpanded(false); setSearchQuery(''); };
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(ROUTES.CATALOGUE);
    handleSearchClose();
  };

  const handleUserMenuOpen = (e: React.MouseEvent<HTMLElement>) => setAnchorEl(e.currentTarget);
  const handleUserMenuClose = () => setAnchorEl(null);

  const handleLogout = async () => {
    handleUserMenuClose();
    await dispatch(logoutThunk());
    navigate(ROUTES.LOGIN);
  };

  const isNavActive = (path: string) => location.pathname === path;

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: 'background.paper',
        borderBottom: '1px solid',
        borderColor: 'divider',
        zIndex: (t) => t.zIndex.appBar,
      }}
    >
      <Toolbar
        sx={{
          minHeight: { xs: 52, md: 56 },
          px: { xs: 2, md: 3 },
          gap: 1,
        }}
      >
        {/* ── Logo ── */}
        <Box
          sx={{ display: 'flex', alignItems: 'center', gap: 1, cursor: 'pointer', mr: 2 }}
          onClick={() => navigate(ROUTES.HOME)}
          role="link"
          aria-label="BookWorm Home"
        >
          <GridViewIcon sx={{ color: 'primary.main', fontSize: 22 }} />
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              color: 'text.primary',
              fontSize: '1rem',
              letterSpacing: '-0.02em',
              whiteSpace: 'nowrap',
            }}
          >
            Book Worm
          </Typography>
        </Box>

        {/* ── Search expansion / nav links ── */}
        {searchExpanded ? (
          <Box
            component="form"
            onSubmit={handleSearchSubmit}
            sx={{ flex: 1, display: 'flex', alignItems: 'center', gap: 1, mx: 1 }}
          >
            <SearchOutlinedIcon sx={{ color: 'text.secondary', fontSize: 20, flexShrink: 0 }} />
            <InputBase
              inputRef={searchInputRef}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Escape' && handleSearchClose()}
              placeholder="Search books, authors, genres…"
              sx={{ flex: 1, color: 'text.primary', fontSize: '0.875rem' }}
            />
            <IconButton size="small" onClick={handleSearchClose} sx={{ color: 'text.secondary', p: 0.5 }}>
              <CloseIcon sx={{ fontSize: 16 }} />
            </IconButton>
          </Box>
        ) : (
          <>
            {!isMobile && <Divider orientation="vertical" flexItem sx={{ mx: 1, borderColor: 'divider' }} />}
            {!isMobile && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, flex: 1 }}>
                {NAV_LINKS.map((link) => (
                  <Button
                    key={link.label}
                    onClick={() => navigate(link.path)}
                    sx={{
                      color: isNavActive(link.path) ? 'primary.main' : 'text.secondary',
                      fontSize: '0.8125rem',
                      fontWeight: isNavActive(link.path) ? 600 : 400,
                      textTransform: 'none',
                      px: 1.5,
                      '&:hover': { color: 'text.primary', bgcolor: 'action.hover' },
                    }}
                  >
                    {link.label}
                  </Button>
                ))}
              </Box>
            )}
            {isMobile && <Box sx={{ flex: 1 }} />}
          </>
        )}

        {/* ── Search icon (hidden when expanded) ── */}
        {!searchExpanded && (
          <IconButton
            onClick={handleSearchOpen}
            size="small"
            aria-label="Search"
            sx={{ color: 'text.secondary', '&:hover': { color: 'text.primary' } }}
          >
            <SearchOutlinedIcon sx={{ fontSize: 20 }} />
          </IconButton>
        )}

        {/* ── Theme toggle ── */}
        <IconButton
          onClick={toggleTheme}
          size="small"
          aria-label={`Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`}
          sx={{ color: 'text.secondary', '&:hover': { color: 'text.primary' } }}
        >
          {mode === 'dark'
            ? <LightModeOutlinedIcon sx={{ fontSize: 20 }} />
            : <DarkModeOutlinedIcon sx={{ fontSize: 20 }} />}
        </IconButton>

        {/* ── Cart icon ── */}
        <IconButton
          onClick={() => navigate(ROUTES.CART)}
          aria-label={`Cart (${cartCount} items)`}
          size="small"
          sx={{ color: 'text.secondary', '&:hover': { color: 'text.primary' } }}
        >
          <Badge
            badgeContent={cartCount || undefined}
            color="error"
            sx={{ '& .MuiBadge-badge': { fontSize: '0.6rem', minWidth: 16, height: 16 } }}
          >
            <ShoppingCartOutlinedIcon sx={{ fontSize: 22 }} />
          </Badge>
        </IconButton>

        {/* ── User avatar / login ── */}
        {isAuthenticated && user ? (
          <>
            <IconButton
              size="small"
              onClick={handleUserMenuOpen}
              aria-label="user menu"
              sx={{ p: 0.5 }}
            >
              <Avatar
                src={user.avatar}
                alt={user.name}
                sx={{ width: 30, height: 30, bgcolor: 'primary.main', fontSize: '0.75rem' }}
              >
                {user.name[0]}
              </Avatar>
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleUserMenuClose}
              transformOrigin={{ horizontal: 'right', vertical: 'top' }}
              anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
              slotProps={{
                paper: {
                  sx: {
                    bgcolor: 'background.paper',
                    border: '1px solid',
                    borderColor: 'divider',
                    mt: 0.5,
                    minWidth: 160,
                  },
                },
              }}
            >
              <Box sx={{ px: 2, py: 1 }}>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>{user.name}</Typography>
                <Typography variant="caption" color="text.secondary">{user.email}</Typography>
              </Box>
              <Divider />
              <MenuItem onClick={() => { handleUserMenuClose(); navigate(ROUTES.ORDERS); }} dense>
                My Orders
              </MenuItem>
              <MenuItem onClick={() => { handleUserMenuClose(); navigate(ROUTES.WISHLIST); }} dense>
                Wishlist
              </MenuItem>
              <Divider />
              <MenuItem onClick={handleLogout} dense sx={{ color: 'error.main' }}>
                Sign Out
              </MenuItem>
            </Menu>
          </>
        ) : (
          <Button
            variant="outlined"
            size="small"
            onClick={() => navigate(ROUTES.LOGIN)}
            sx={{ fontSize: '0.8rem', textTransform: 'none', px: 1.5, py: 0.5 }}
          >
            Sign In
          </Button>
        )}

        {/* ── Mobile hamburger ── */}
        {isMobile && (
          <IconButton
            size="small"
            onClick={() => setMobileOpen(true)}
            aria-label="open menu"
            sx={{ color: 'text.secondary', ml: 0.5 }}
          >
            <MenuIcon />
          </IconButton>
        )}
      </Toolbar>

      {/* ── Mobile drawer ── */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        slotProps={{ paper: { sx: { bgcolor: 'background.paper', width: 240 } } }}
      >
        <Box sx={{ pt: 2 }}>
          <List>
            <ListItemButton onClick={() => { setMobileOpen(false); navigate(ROUTES.HOME); }}>
              <ListItemText primary="Home" />
            </ListItemButton>
            {NAV_LINKS.map((link) => (
              <ListItemButton
                key={link.label}
                onClick={() => { setMobileOpen(false); navigate(link.path); }}
              >
                <ListItemText primary={link.label} />
              </ListItemButton>
            ))}
            <Divider />
            {!isAuthenticated && (
              <ListItemButton onClick={() => { setMobileOpen(false); navigate(ROUTES.LOGIN); }}>
                <ListItemText primary="Sign In" />
              </ListItemButton>
            )}
          </List>
        </Box>
      </Drawer>
    </AppBar>
  );
}

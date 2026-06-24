import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation, Link as RouterLink } from 'react-router-dom';
import {
  AppBar,
  Box,
  CssBaseline,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  useTheme,
  useMediaQuery,
  Avatar,
  Menu,
  MenuItem,
  Tooltip,
  Collapse,
  Badge,
  InputBase,
} from '@mui/material';
import {
  Menu as MenuIcon,
  MenuOpen as MenuOpenIcon,
  Dashboard as DashboardIcon,
  PlayCircle as PlayCircleIcon,
  Image as ImageIcon,
  People as PeopleIcon,
  Campaign as CampaignIcon,
  Church as ChurchIcon,
  School as SchoolIcon,
  AccountBalance as AccountBalanceIcon,
  AttachMoney as AttachMoneyIcon,
  Login as LoginIcon,
  PersonAdd as PersonAddIcon,
  ExpandLess,
  ExpandMore,
  Logout as LogoutIcon,
  Settings as SettingsIcon,
  Person as PersonIcon,
  Notifications as NotificationsIcon,
  Search as SearchIcon,
  CalendarToday as CalendarIcon,
} from '@mui/icons-material';

import { useAuth } from '../contexts/AuthContext';
import { NAVIGATION_STRUCTURE } from '../constants/navigation';
import type { NavigationItem, NavigationSubItem } from '../constants/navigation';
import { ROUTES } from '../constants/routes';
import logoImg from '../assets/logo.jpg';

const drawerWidth = 260;
const collapsedDrawerWidth = 76;

// Map string icon names to MUI components
const IconMap: Record<string, React.ComponentType<any>> = {
  Dashboard: DashboardIcon,
  PlayCircle: PlayCircleIcon,
  Image: ImageIcon,
  People: PeopleIcon,
  Campaign: CampaignIcon,
  Church: ChurchIcon,
  School: SchoolIcon,
  AccountBalance: AccountBalanceIcon,
  AttachMoney: AttachMoneyIcon,
  Login: LoginIcon,
  PersonAdd: PersonAddIcon,
};

export const DashboardLayout: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  const [desktopOpen, setDesktopOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileAnchorEl, setProfileAnchorEl] = useState<null | HTMLElement>(null);
  const [openSubmenus, setOpenSubmenus] = useState<Record<string, boolean>>({});

  const handleDrawerToggle = () => {
    if (isMobile) {
      setMobileOpen(!mobileOpen);
    } else {
      setDesktopOpen(!desktopOpen);
    }
  };

  const handleProfileMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setProfileAnchorEl(event.currentTarget);
  };

  const handleProfileMenuClose = () => {
    setProfileAnchorEl(null);
  };

  const handleLogout = async () => {
    handleProfileMenuClose();
    await logout();
    navigate(ROUTES.LOGIN);
  };

  const handleToggleSubmenu = (title: string) => {
    setOpenSubmenus((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  const isRouteActive = (path?: string) => {
    if (!path) return false;
    if (path === ROUTES.DASHBOARD) {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  const renderIcon = (iconName: string, active: boolean) => {
    const IconComponent = IconMap[iconName] || DashboardIcon;
    return (
      <IconComponent
        sx={{
          color: active ? 'primary.main' : 'text.secondary',
          transition: 'color 0.15s ease',
        }}
      />
    );
  };

  // Get current date string formatted nicely
  const getFormattedDate = () => {
    return new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const drawerContent = (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', bgcolor: 'transparent' }}>
      {/* Brand Header */}
      <Box
        sx={{
          height: 64,
          display: 'flex',
          alignItems: 'center',
          px: 3,
          justifyContent: !isMobile && !desktopOpen ? 'center' : 'space-between',
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        {isMobile || desktopOpen ? (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box
              component="img"
              src={logoImg}
              alt="Sanctify Logo"
              sx={{
                width: 32,
                height: 32,
                borderRadius: '8px',
                objectFit: 'cover',
              }}
            />
            <Box>
              <Typography variant="h6" color="text.primary" sx={{ fontWeight: 800, letterSpacing: '0.2px', lineHeight: 1.2 }}>
                Sanctify
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', fontSize: '0.625rem', fontWeight: 600, letterSpacing: '0.2px' }}>
                ENTERPRISE PLATFORM
              </Typography>
            </Box>
          </Box>
        ) : (
          <Box
            component="img"
            src={logoImg}
            alt="Sanctify Logo"
            sx={{
              width: 36,
              height: 36,
              borderRadius: '8px',
              objectFit: 'cover',
            }}
          />
        )}
      </Box>

      {/* Navigation List */}
      <Box sx={{ flexGrow: 1, overflowY: 'auto', py: 2.5, px: (isMobile || desktopOpen) ? 2 : 1 }}>
        {NAVIGATION_STRUCTURE.map((categoryObj, catIdx) => {
          const showCategoryLabel = (isMobile || desktopOpen) && categoryObj.category;
          return (
            <Box key={catIdx} sx={{ mb: 2.5 }}>
              {showCategoryLabel && (
                <Typography
                  variant="caption"
                  color="text.disabled"
                  sx={{
                    px: 1.5,
                    mb: 1,
                    display: 'block',
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    fontSize: '0.675rem',
                    fontWeight: 700,
                  }}
                >
                  {categoryObj.category}
                </Typography>
              )}
              <List sx={{ p: 0, gap: 0.5, display: 'flex', flexDirection: 'column' }}>
                {categoryObj.items.map((item: NavigationItem, itemIdx) => {
                  const hasSubmenu = item.items && item.items.length > 0;
                  const active = isRouteActive(item.path);
                  const isSubmenuOpen = openSubmenus[item.title] || false;

                  const listItemContent = (
                    <ListItemButton
                      component={hasSubmenu ? 'div' : RouterLink}
                      to={hasSubmenu ? undefined : item.path}
                      onClick={hasSubmenu ? () => handleToggleSubmenu(item.title) : undefined}
                      sx={{
                        minHeight: 40,
                        px: (isMobile || desktopOpen) ? 1.5 : 0,
                        justifyContent: (isMobile || desktopOpen) ? 'initial' : 'center',
                        borderRadius: '8px',
                        mb: 0.5,
                        backgroundColor: active ? 'rgba(59, 130, 246, 0.08)' : 'transparent',
                        borderLeft: active ? '4px solid' : '4px solid transparent',
                        borderLeftColor: 'primary.main',
                        transition: 'all 0.2s ease',
                        '&:hover': {
                          backgroundColor: active ? 'rgba(59, 130, 246, 0.12)' : 'action.hover',
                        },
                      }}
                    >
                      <ListItemIcon
                        sx={{
                          minWidth: 0,
                          mr: (isMobile || desktopOpen) ? 1.5 : 0,
                          justifyContent: 'center',
                        }}
                      >
                        {renderIcon(item.iconName, active)}
                      </ListItemIcon>
                      {(isMobile || desktopOpen) && (
                        <ListItemText
                          primary={
                            <Typography
                              variant="body2"
                              sx={{
                                fontWeight: active ? 700 : 500,
                                color: active ? 'primary.main' : 'text.secondary',
                              }}
                            >
                              {item.title}
                            </Typography>
                          }
                        />
                      )}
                      {(isMobile || desktopOpen) && hasSubmenu && (
                        isSubmenuOpen ? <ExpandLess sx={{ fontSize: '1.1rem', color: 'text.secondary' }} /> : <ExpandMore sx={{ fontSize: '1.1rem', color: 'text.secondary' }} />
                      )}
                    </ListItemButton>
                  );

                  return (
                    <React.Fragment key={itemIdx}>
                      {isMobile || desktopOpen ? (
                        <ListItem disablePadding sx={{ display: 'block' }}>
                          {listItemContent}
                          {hasSubmenu && (
                            <Collapse in={isSubmenuOpen} timeout="auto" unmountOnExit>
                              <List component="div" disablePadding sx={{ pl: 2.5, mt: 0.5, display: 'flex', flexDirection: 'column', gap: 0.25 }}>
                                {item.items!.map((subItem: NavigationSubItem, subIdx) => {
                                  const subActive = isRouteActive(subItem.path);
                                  return (
                                    <ListItemButton
                                      key={subIdx}
                                      component={RouterLink}
                                      to={subItem.path}
                                      sx={{
                                        minHeight: 32,
                                        borderRadius: '8px',
                                        backgroundColor: subActive ? 'rgba(30, 58, 138, 0.04)' : 'transparent',
                                        '&:hover': {
                                          backgroundColor: 'action.hover',
                                        },
                                      }}
                                    >
                                      <ListItemText
                                        primary={
                                          <Typography
                                            variant="body2"
                                            sx={{
                                              fontWeight: subActive ? 600 : 500,
                                              color: subActive ? 'text.primary' : 'text.secondary',
                                            }}
                                          >
                                            {subItem.title}
                                          </Typography>
                                        }
                                      />
                                    </ListItemButton>
                                  );
                                })}
                              </List>
                            </Collapse>
                          )}
                        </ListItem>
                      ) : (
                        <Tooltip title={item.title} placement="right" arrow key={itemIdx}>
                          <ListItem disablePadding sx={{ display: 'block' }}>
                            {listItemContent}
                          </ListItem>
                        </Tooltip>
                      )}
                    </React.Fragment>
                  );
                })}
              </List>
            </Box>
          );
        })}
      </Box>

      {/* User Info footer in Sidebar when open */}
      {(isMobile || desktopOpen) && user && (
        <Box sx={{ p: 2, borderTop: '1px solid', borderColor: 'divider' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Avatar sx={{ bgcolor: 'secondary.main', width: 36, height: 36, fontSize: '0.9rem', fontWeight: 600 }}>
              {user.fullName ? user.fullName.substring(0, 2) : 'US'}
            </Avatar>
            <Box sx={{ minWidth: 0, flexGrow: 1 }}>
              <Typography variant="subtitle2" noWrap color="text.primary" sx={{ fontWeight: 600, lineHeight: 1.2 }}>
                {user.fullName}
              </Typography>
              <Typography variant="caption" noWrap color="text.secondary" sx={{ display: 'block' }}>
                {user.role}
              </Typography>
            </Box>
          </Box>
        </Box>
      )}
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <CssBaseline />

      {/* AppBar (Header) */}
      <AppBar
        position="fixed"
        sx={{
          width: {
            md: `calc(100% - ${isMobile ? 0 : (desktopOpen ? drawerWidth : collapsedDrawerWidth)}px)`,
          },
          ml: {
            md: `${isMobile ? 0 : (desktopOpen ? drawerWidth : collapsedDrawerWidth)}px`,
          },
          transition: theme.transitions.create(['width', 'margin'], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
          }),
          zIndex: theme.zIndex.drawer + 1,
        }}
      >
        <Toolbar sx={{ px: { xs: 2, sm: 4 }, display: 'flex', justifyContent: 'space-between' }}>
          {/* Left section: Drawer Toggle + App branding */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <IconButton
              color="inherit"
              aria-label="toggle drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 0.5 }}
            >
              {isMobile ? (
                <MenuIcon />
              ) : (
                desktopOpen ? <MenuOpenIcon /> : <MenuIcon />
              )}
            </IconButton>

            {(!desktopOpen || isMobile) && (
              <Box
                component="img"
                src={logoImg}
                alt="Sanctify Logo"
                sx={{
                  width: 28,
                  height: 28,
                  borderRadius: '6px',
                  objectFit: 'cover',
                }}
              />
            )}

            <Typography
              variant="h6"
              noWrap
              component="div"
              color="text.primary"
              sx={{ fontWeight: 700, letterSpacing: '-0.3px', display: { xs: 'none', sm: 'block' } }}
            >
              Sanctify
            </Typography>
          </Box>

          {/* Middle section: Global Search (Desktop only) */}
          {!isMobile && (
            <Box
              sx={{
                position: 'relative',
                borderRadius: '8px',
                bgcolor: 'rgba(255, 255, 255, 0.5)',
                border: '1px solid rgba(255, 255, 255, 0.35)',
                backdropFilter: 'blur(4px)',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.02)',
                '&:hover': {
                  bgcolor: 'rgba(255, 255, 255, 0.8)',
                  borderColor: 'rgba(59, 130, 246, 0.3)',
                },
                mx: 3,
                width: '100%',
                maxWidth: 400,
                display: 'flex',
                alignItems: 'center',
                px: 1.5,
                py: 0.5,
              }}
            >
              <SearchIcon sx={{ color: 'text.secondary', mr: 1, fontSize: '1.2rem' }} />
              <InputBase
                placeholder="Search everything... (Press / to focus)"
                sx={{
                  width: '100%',
                  fontSize: '0.8125rem',
                  color: 'text.primary',
                }}
              />
              <Box
                sx={{
                  border: '1px solid #cbd5e1',
                  borderRadius: '4px',
                  px: 0.8,
                  py: 0.1,
                  bgcolor: '#ffffff',
                  fontSize: '0.65rem',
                  color: 'text.secondary',
                  fontWeight: 700,
                }}
              >
                /
              </Box>
            </Box>
          )}

          {/* Right section: Date, Notification, Avatar */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2.5 }}>
            {/* Live Date display (Desktop only) */}
             {!isMobile && (
               <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, bgcolor: 'rgba(255,255,255,0.4)', px: 1.5, py: 0.75, borderRadius: '20px', border: '1px solid rgba(255,255,255,0.35)' }}>
                 <CalendarIcon sx={{ fontSize: '0.9rem', color: 'primary.main' }} />
                 <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, fontSize: '0.75rem', letterSpacing: '0.2px' }}>
                   {getFormattedDate()}
                 </Typography>
               </Box>
             )}
 
             {/* Notification Bell */}
             <IconButton
               size="medium"
               sx={{
                 color: 'text.secondary',
                 bgcolor: 'rgba(255, 255, 255, 0.5)',
                 border: '1px solid rgba(255, 255, 255, 0.35)',
                 transition: 'all 0.2s',
                 '&:hover': {
                   color: 'primary.main',
                   bgcolor: 'rgba(59, 130, 246, 0.05)',
                   borderColor: 'rgba(59, 130, 246, 0.2)',
                   transform: 'scale(1.05)',
                 },
               }}
             >
               <Badge color="error" variant="dot" overlap="circular">
                 <NotificationsIcon sx={{ fontSize: '1.2rem' }} />
               </Badge>
             </IconButton>

            {user && (
              <>
                <IconButton
                  onClick={handleProfileMenuOpen}
                  size="small"
                  aria-controls="profile-menu"
                  aria-haspopup="true"
                  sx={{ p: 0.5 }}
                >
                  <Avatar sx={{ bgcolor: 'primary.main', width: 32, height: 32, fontSize: '0.8rem', fontWeight: 600 }}>
                    {user.fullName ? user.fullName.substring(0, 2) : 'US'}
                  </Avatar>
                </IconButton>
              </>
            )}
            
            {/* Profile Dropdown Menu */}
            <Menu
              id="profile-menu"
              anchorEl={profileAnchorEl}
              open={Boolean(profileAnchorEl)}
              onClose={handleProfileMenuClose}
              transformOrigin={{ horizontal: 'right', vertical: 'top' }}
              anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
              slotProps={{
                paper: {
                  sx: {
                    mt: 1.5,
                    minWidth: 180,
                    boxShadow: '0 4px 20px 0 rgba(0,0,0,0.05)',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                  },
                },
              }}
            >
              <MenuItem onClick={handleProfileMenuClose} sx={{ gap: 1.5, py: 1.2 }}>
                <PersonIcon fontSize="small" color="action" />
                <Typography variant="body2">My Profile</Typography>
              </MenuItem>
              <MenuItem onClick={handleProfileMenuClose} sx={{ gap: 1.5, py: 1.2 }}>
                <SettingsIcon fontSize="small" color="action" />
                <Typography variant="body2">Settings</Typography>
              </MenuItem>
              <Divider sx={{ my: 0.5 }} />
              <MenuItem onClick={handleLogout} sx={{ gap: 1.5, py: 1.2, color: 'error.main' }}>
                <LogoutIcon fontSize="small" color="error" />
                <Typography variant="body2" sx={{ fontWeight: 600 }}>Log Out</Typography>
              </MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Left Drawer Side Navigation */}
      <Box
        component="nav"
        sx={{
          width: { md: desktopOpen ? drawerWidth : collapsedDrawerWidth },
          flexShrink: { md: 0 },
          transition: theme.transitions.create('width', {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
          }),
        }}
      >
        {/* Mobile View Drawer */}
        {isMobile ? (
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={handleDrawerToggle}
            ModalProps={{
              keepMounted: true, // Better open performance on mobile.
            }}
            sx={{
              display: { xs: 'block', md: 'none' },
              '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
            }}
          >
            {drawerContent}
          </Drawer>
        ) : (
          /* Desktop View Drawer (Collapsible) */
          <Drawer
            variant="permanent"
            open={desktopOpen}
            sx={{
              display: { xs: 'none', md: 'block' },
              '& .MuiDrawer-paper': {
                boxSizing: 'border-box',
                width: desktopOpen ? drawerWidth : collapsedDrawerWidth,
                transition: theme.transitions.create('width', {
                  easing: theme.transitions.easing.sharp,
                  duration: theme.transitions.duration.enteringScreen,
                }),
                overflowX: 'hidden',
              },
            }}
          >
            {drawerContent}
          </Drawer>
        )}
      </Box>

      {/* Main Content Area */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 2.5, sm: 4 },
          width: {
            md: `calc(100% - ${desktopOpen ? drawerWidth : collapsedDrawerWidth}px)`,
          },
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          mt: '64px', // Space for AppBar
          transition: theme.transitions.create(['width', 'margin'], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
          }),
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
};

export default DashboardLayout;

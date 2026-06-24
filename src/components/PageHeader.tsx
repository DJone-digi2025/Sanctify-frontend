import React from 'react';
import { useLocation, Link as RouterLink } from 'react-router-dom';
import { Box, Breadcrumbs, Link, Typography } from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import { ROUTES } from '../constants/routes';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: Array<{ label: string; path?: string }>;
}

// Map path segments to human readable names
const segmentNameMap: Record<string, string> = {
  '': 'Dashboard',
  'media': 'Media',
  'gallery': 'Gallery',
  'members': 'Members',
  'announcements': 'Announcements',
  'sacraments': 'Sacraments',
  'sunday-school': 'Sunday School',
  'assets': 'Assets',
  'finance': 'Finance',
  'login': 'Login',
  'register': 'Register',
};

export const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle, breadcrumbs }) => {
  const location = useLocation();

  // Generate breadcrumbs automatically if not explicitly provided
  const renderBreadcrumbs = () => {
    if (breadcrumbs) {
      return breadcrumbs;
    }

    const pathSegments = location.pathname.split('/').filter((x) => x);
    const crumbs = [{ label: 'Dashboard', path: ROUTES.DASHBOARD as string }];

    let currentPath = '';
    pathSegments.forEach((segment) => {
      currentPath += `/${segment}`;

      crumbs.push({
        label: segmentNameMap[segment] || segment.charAt(0).toUpperCase() + segment.slice(1),
        path: currentPath,
      });
    });

    // Remove duplicates or clean up for Dashboard path
    if (location.pathname === ROUTES.DASHBOARD) {
      return [{ label: 'Dashboard' }];
    }

    return crumbs;
  };

  const activeCrumbs = renderBreadcrumbs();

  return (
    <Box sx={{ mb: 4 }}>
      {/* Breadcrumbs */}
      <Breadcrumbs
        separator={<NavigateNextIcon fontSize="small" />}
        aria-label="breadcrumb"
        sx={{ mb: 1, '& .MuiBreadcrumbs-separator': { color: 'text.disabled' } }}
      >
        {activeCrumbs.map((crumb, index) => {
          const isLast = index === activeCrumbs.length - 1;
          
          if (isLast || !crumb.path) {
            return (
              <Typography
                key={index}
                variant="body2"
                color="text.secondary"
                sx={{ fontWeight: 500 }}
              >
                {crumb.label}
              </Typography>
            );
          }

          return (
            <Link
              key={index}
              component={RouterLink}
              to={crumb.path}
              underline="hover"
              color="text.disabled"
              variant="body2"
              sx={{
                fontWeight: 500,
                '&:hover': {
                  color: 'primary.main',
                },
              }}
            >
              {crumb.label}
            </Link>
          );
        })}
      </Breadcrumbs>

      {/* Title & Subtitle */}
      <Typography variant="h4" component="h1" color="text.primary" sx={{ mb: 0.5, fontWeight: 700 }}>
        {title}
      </Typography>
      {subtitle && (
        <Typography variant="body2" color="text.secondary">
          {subtitle}
        </Typography>
      )}
    </Box>
  );
};

export default PageHeader;

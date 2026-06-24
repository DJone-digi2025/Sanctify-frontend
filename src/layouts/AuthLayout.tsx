import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { Box, Card, CardContent, Typography, Container } from '@mui/material';
import { useAuth } from '../contexts/AuthContext';
import { ROUTES } from '../constants/routes';

export const AuthLayout: React.FC = () => {
  const { user } = useAuth();

  // If the user is already logged in, redirect them to dashboard
  if (user) {
    return <Navigate to={ROUTES.DASHBOARD} replace />;
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 50%, #1d4ed8 100%)',
        py: 6,
      }}
    >
      <Container maxWidth="sm">
        <Box sx={{ textAlignment: 'center', mb: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Box
            sx={{
              width: 50,
              height: 50,
              borderRadius: '12px',
              bgcolor: 'secondary.main',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: 800,
              fontSize: '1.6rem',
              mb: 1.5,
              boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
            }}
          >
            S
          </Box>
          <Typography variant="h4" component="h1" color="white" gutterBottom sx={{ letterSpacing: '1px', fontWeight: 800 }}>
            Sanctify
          </Typography>
          <Typography variant="body1" color="grey.400" sx={{ fontWeight: 500 }}>
            Enterprise Monitoring Platform
          </Typography>
        </Box>

        <Card
          sx={{
            borderRadius: 3,
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.25)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
          }}
        >
          <CardContent sx={{ p: { xs: 3, sm: 5 } }}>
            <Outlet />
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default AuthLayout;

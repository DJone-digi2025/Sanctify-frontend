import React, { useState } from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  Chip,
  Divider,
  Snackbar,
  Alert,
} from '@mui/material';
import {
  People as PeopleIcon,
  Home as HomeIcon,
  Handshake as VolunteerIcon,
  Campaign as CampaignIcon,
  AccountBalance as AssetIcon,
  AttachMoney as IncomeIcon,
  PlayCircle as MediaIcon,
  Event as EventIcon,
  Add as AddIcon,
  TrendingUp as TrendingUpIcon,
} from '@mui/icons-material';

import PageHeader from '../../components/PageHeader';
import AddIndividualModal from '../../modules/members/modals/AddIndividualModal';
import AddFinanceEntryModal from '../../modules/finance/modals/AddFinanceEntryModal';
import UploadMediaModal from '../../modules/media/modals/UploadMediaModal';

export const Dashboard: React.FC = () => {
  // Modal open states
  const [individualOpen, setIndividualOpen] = useState(false);
  const [financeOpen, setFinanceOpen] = useState(false);
  const [mediaOpen, setMediaOpen] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  // Mock numbers
  const metrics = [
    { title: 'Total Members', value: '1,248', icon: PeopleIcon, color1: '#1e3a8a', color2: '#3b82f6', trend: '+12.4%', trendLabel: 'vs last month' },
    { title: 'Total Families', value: '412', icon: HomeIcon, color1: '#0f766e', color2: '#14b8a6', trend: '+4.2%', trendLabel: 'vs last month' },
    { title: 'Total Volunteers', value: '184', icon: VolunteerIcon, color1: '#b45309', color2: '#f59e0b', trend: '+8.1%', trendLabel: 'vs last month' },
    { title: 'Total Announcements', value: '18', icon: CampaignIcon, color1: '#7c3aed', color2: '#a78bfa', trend: '4 Active', trendLabel: 'bulletins currently active' },
    { title: 'Total Assets', value: '64 Items', icon: AssetIcon, color1: '#475569', color2: '#94a3b8', trend: '$245k', trendLabel: 'total net valuation' },
    { title: 'Total Income', value: '$45,820', icon: IncomeIcon, color1: '#10b981', color2: '#34d399', trend: '+18.5%', trendLabel: 'vs last quarter' },
  ];

  const recentActivities = [
    { id: 1, type: 'member', text: 'New member John Doe registered online', time: '10 minutes ago' },
    { id: 2, type: 'finance', text: 'Weekly offering contribution batch of $5,400 posted', time: '1 hour ago' },
    { id: 3, type: 'asset', text: 'Audio Equipment "Sound Mixer Pro" checked out by Admin', time: '3 hours ago' },
    { id: 4, type: 'announcement', text: 'Announcement "Summer Camp Signup" published', time: 'Yesterday' },
  ];

  const upcomingEvents = [
    { id: 1, title: 'Sunday Morning Worship Service', date: 'June 28, 2026', time: '09:00 AM' },
    { id: 2, title: 'Youth Group Weekly Fellowship', date: 'June 30, 2026', time: '06:30 PM' },
    { id: 3, title: 'Monthly Administrative Board Committee', date: 'July 02, 2026', time: '07:00 PM' },
  ];

  const handleSaveIndividual = (data: any) => {
    setSnackbarMessage(`Successfully registered member: ${data.fullName}`);
    setSnackbarOpen(true);
    setIndividualOpen(false);
  };

  const handleSaveFinance = (data: any) => {
    setSnackbarMessage(`Successfully recorded transaction: $${data.amount} (${data.description})`);
    setSnackbarOpen(true);
    setFinanceOpen(false);
  };

  const handleSaveMedia = (data: any) => {
    setSnackbarMessage(`Successfully uploaded media sermon: "${data.title}"`);
    setSnackbarOpen(true);
    setMediaOpen(false);
  };

  return (
    <Box>
      <PageHeader
        title="Dashboard"
        subtitle="Operational intelligence overview for Sanctify Enterprise Monitoring Platform."
      />

      {/* Analytics Grid */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
              <Card
                sx={{
                  height: '100%',
                  position: 'relative',
                  overflow: 'hidden',
                  pt: '4px', // Space for top gradient border
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: `linear-gradient(to right, ${metric.color1}, ${metric.color2})`,
                  },
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
                      {metric.title}
                    </Typography>
                    <Avatar
                      sx={{
                        background: `linear-gradient(135deg, ${metric.color1} 0%, ${metric.color2} 100%)`,
                        color: 'white',
                        width: 38,
                        height: 38,
                        borderRadius: '8px',
                        boxShadow: '0 4px 10px rgba(59, 130, 246, 0.15)',
                      }}
                    >
                      <Icon sx={{ fontSize: '1.25rem' }} />
                    </Avatar>
                  </Box>

                  <Typography variant="h3" color="text.primary" sx={{ fontWeight: 800, mb: 1, letterSpacing: '-0.02em' }}>
                    {metric.value}
                  </Typography>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, flexWrap: 'wrap' }}>
                    <Chip
                      icon={<TrendingUpIcon sx={{ fontSize: '0.9rem !important' }} />}
                      label={metric.trend}
                      size="small"
                      sx={{
                        height: 20,
                        fontSize: '0.725rem',
                        fontWeight: 700,
                        bgcolor: '#f0fdf4',
                        color: '#15803d',
                        borderColor: '#bbf7d0',
                        '& .MuiChip-icon': { color: '#15803d' },
                      }}
                      variant="outlined"
                    />
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>
                      {metric.trendLabel}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      {/* Activities, Events and Quick Actions */}
      <Grid container spacing={3}>
        {/* Recent Activities */}
        <Grid size={{ xs: 12, md: 5 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2.5 }}>
                Recent Activities
              </Typography>
              <List sx={{ p: 0 }}>
                {recentActivities.map((activity, idx) => (
                  <React.Fragment key={activity.id}>
                    <ListItem sx={{ py: 1.5, px: 0 }}>
                      <ListItemAvatar sx={{ minWidth: 44 }}>
                        <Avatar
                          sx={{
                            width: 32,
                            height: 32,
                            bgcolor: 'primary.light',
                            color: 'white',
                            fontSize: '0.8rem',
                          }}
                        >
                          {activity.type.substring(0, 1).toUpperCase()}
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={
                          <Typography variant="body2" color="text.primary" sx={{ fontWeight: 500 }}>
                            {activity.text}
                          </Typography>
                        }
                        secondary={
                          <Typography variant="caption" color="text.secondary">
                            {activity.time}
                          </Typography>
                        }
                      />
                    </ListItem>
                    {idx < recentActivities.length - 1 && <Divider component="li" />}
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Upcoming Events */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2.5 }}>
                Upcoming Events
              </Typography>
              <List sx={{ p: 0 }}>
                {upcomingEvents.map((event, idx) => (
                  <React.Fragment key={event.id}>
                    <ListItem sx={{ py: 1.5, px: 0 }} alignItems="flex-start">
                      <ListItemAvatar sx={{ minWidth: 44, mt: 0.5 }}>
                        <Avatar
                          sx={{
                            width: 32,
                            height: 32,
                            bgcolor: 'secondary.light',
                            color: 'white',
                          }}
                        >
                          <EventIcon fontSize="small" />
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={
                          <Typography variant="body2" color="text.primary" sx={{ fontWeight: 600 }}>
                            {event.title}
                          </Typography>
                        }
                        secondary={
                          <Box sx={{ display: 'flex', gap: 1, mt: 0.8 }}>
                            <Chip label={event.date} size="small" variant="outlined" sx={{ fontSize: '0.675rem', height: 18 }} />
                            <Chip label={event.time} size="small" color="primary" variant="outlined" sx={{ fontSize: '0.675rem', height: 18 }} />
                          </Box>
                        }
                      />
                    </ListItem>
                    {idx < upcomingEvents.length - 1 && <Divider component="li" />}
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Quick Actions */}
        <Grid size={{ xs: 12, md: 3 }}>
          <Card
            sx={{
              height: '100%',
              bgcolor: 'primary.main',
              color: 'white',
              border: 'none',
              backgroundImage: 'linear-gradient(135deg, #1e3a8a 0%, #172554 100%)',
            }}
          >
            <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', height: '100%' }}>
              <Typography variant="h6" color="white" sx={{ fontWeight: 700, mb: 3 }}>
                Quick Actions
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, flexGrow: 1 }}>
                <Button
                  variant="contained"
                  color="secondary"
                  fullWidth
                  startIcon={<AddIcon />}
                  onClick={() => setIndividualOpen(true)}
                  sx={{
                    justifyContent: 'flex-start',
                    py: 1.2,
                    boxShadow: 'none',
                    fontWeight: 700,
                    '&:hover': { bgcolor: 'secondary.light' },
                  }}
                >
                  Register New Member
                </Button>
                <Button
                  variant="outlined"
                  fullWidth
                  startIcon={<IncomeIcon />}
                  onClick={() => setFinanceOpen(true)}
                  sx={{
                    justifyContent: 'flex-start',
                    py: 1.2,
                    color: 'white',
                    borderColor: 'rgba(255,255,255,0.3)',
                    fontWeight: 600,
                    '&:hover': {
                      borderColor: 'white',
                      backgroundColor: 'rgba(255,255,255,0.08)',
                    },
                  }}
                >
                  Record Contribution
                </Button>
                <Button
                  variant="outlined"
                  fullWidth
                  startIcon={<MediaIcon />}
                  onClick={() => setMediaOpen(true)}
                  sx={{
                    justifyContent: 'flex-start',
                    py: 1.2,
                    color: 'white',
                    borderColor: 'rgba(255,255,255,0.3)',
                    fontWeight: 600,
                    '&:hover': {
                      borderColor: 'white',
                      backgroundColor: 'rgba(255,255,255,0.08)',
                    },
                  }}
                >
                  Upload Media Sermon
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Mounted dialogs */}
      <AddIndividualModal
        open={individualOpen}
        onClose={() => setIndividualOpen(false)}
        onSave={handleSaveIndividual}
      />
      <AddFinanceEntryModal
        open={financeOpen}
        onClose={() => setFinanceOpen(false)}
        onSave={handleSaveFinance}
      />
      <UploadMediaModal
        open={mediaOpen}
        onClose={() => setMediaOpen(false)}
        onSave={handleSaveMedia}
      />
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={4000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert onClose={() => setSnackbarOpen(false)} severity="success" variant="filled" sx={{ width: '100%' }}>
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Dashboard;


import React, { useState } from 'react';
import { Grid, TextField, MenuItem, Alert } from '@mui/material';
import BaseModal from '../../../components/BaseModal';

interface BroadcastModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (broadcastData: any) => void;
}

export const BroadcastModal: React.FC<BroadcastModalProps> = ({ open, onClose, onSave }) => {
  const [subject, setSubject] = useState('');
  const [channel, setChannel] = useState('Email');
  const [targetGroup, setTargetGroup] = useState('All Members');
  const [messageText, setMessageText] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject || !messageText) {
      setError('Please fill out all required fields.');
      return;
    }
    setError(null);

    onSave({
      subject,
      channel,
      targetGroup,
      messageText,
    });

    setSubject('');
    setChannel('Email');
    setTargetGroup('All Members');
    setMessageText('');
  };

  return (
    <BaseModal
      open={open}
      onClose={onClose}
      onSave={handleSubmit}
      title="Create Message Broadcast"
      description="Send an announcement via email, SMS text message, or app notification."
      maxWidth="md"
      saveLabel="Send Broadcast"
    >
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Grid container spacing={2} sx={{ mt: 0.5 }}>
        <Grid size={{ xs: 12 }}>
          <TextField
            required
            fullWidth
            label="Subject / Headline"
            placeholder="Important Update Regarding Sunday Fellowship"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            select
            label="Channel"
            value={channel}
            onChange={(e) => setChannel(e.target.value)}
          >
            <MenuItem value="Email">Email Newsletter</MenuItem>
            <MenuItem value="SMS">SMS Text Message</MenuItem>
            <MenuItem value="Push">Mobile App Push Notification</MenuItem>
            <MenuItem value="All">Multi-Channel (All)</MenuItem>
          </TextField>
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            select
            label="Target Audience Group"
            value={targetGroup}
            onChange={(e) => setTargetGroup(e.target.value)}
          >
            <MenuItem value="All Members">All Members</MenuItem>
            <MenuItem value="Volunteers Team">Volunteers Team</MenuItem>
            <MenuItem value="Parents / Families">Parents / Families</MenuItem>
            <MenuItem value="Sunday School Teachers">Sunday School Teachers</MenuItem>
          </TextField>
        </Grid>
        <Grid size={{ xs: 12 }}>
          <TextField
            required
            fullWidth
            multiline
            rows={4}
            label="Broadcast Message Body"
            placeholder="Type your announcement content here..."
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
          />
        </Grid>
      </Grid>
    </BaseModal>
  );
};

export default BroadcastModal;



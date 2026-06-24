import React, { useState } from 'react';
import { Grid, TextField, MenuItem, Alert } from '@mui/material';
import BaseModal from '../../../components/BaseModal';

interface AddAnnouncementModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (announcementData: any) => void;
}

export const AddAnnouncementModal: React.FC<AddAnnouncementModalProps> = ({ open, onClose, onSave }) => {
  const [title, setTitle] = useState('');
  const [audience, setAudience] = useState('General Congregation');
  const [expiryDate, setExpiryDate] = useState('');
  const [status, setStatus] = useState('Active');
  const [content, setContent] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !expiryDate || !content) {
      setError('Please fill out all required fields.');
      return;
    }
    setError(null);

    onSave({
      title,
      audience,
      publishDate: new Date().toISOString().split('T')[0],
      expiryDate,
      status,
      content,
    });

    setTitle('');
    setAudience('General Congregation');
    setExpiryDate('');
    setStatus('Active');
    setContent('');
  };

  return (
    <BaseModal
      open={open}
      onClose={onClose}
      onSave={handleSubmit}
      title="Create Announcement"
      description="Write a bulletin announcement or broadcast message for target congregation audiences."
      maxWidth="md"
      saveLabel="Create Announcement"
    >
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Grid container spacing={2} sx={{ mt: 0.5 }}>
        <Grid size={{ xs: 12 }}>
          <TextField
            required
            fullWidth
            label="Announcement Title"
            placeholder="Curriculum Meeting or Special Service"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            select
            label="Target Audience"
            value={audience}
            onChange={(e) => setAudience(e.target.value)}
          >
            <MenuItem value="General Congregation">General Congregation</MenuItem>
            <MenuItem value="All Parents & Youths">All Parents & Youths</MenuItem>
            <MenuItem value="Volunteers Team">Volunteers Team</MenuItem>
            <MenuItem value="Sunday School Teachers">Sunday School Teachers</MenuItem>
          </TextField>
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            required
            fullWidth
            type="date"
            label="Expiry Date"
            value={expiryDate}
            onChange={(e) => setExpiryDate(e.target.value)}
            slotProps={{
              inputLabel: {
                shrink: true,
              },
            }}
          />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <TextField
            fullWidth
            select
            label="Roster Status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <MenuItem value="Active">Active / Publish</MenuItem>
            <MenuItem value="Draft">Save as Draft</MenuItem>
          </TextField>
        </Grid>
        <Grid size={{ xs: 12 }}>
          <TextField
            required
            fullWidth
            multiline
            rows={4}
            label="Announcement Content"
            placeholder="Enter announcement text content details..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </Grid>
      </Grid>
    </BaseModal>
  );
};

export default AddAnnouncementModal;



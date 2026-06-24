import React, { useState } from 'react';
import { Grid, TextField, Alert } from '@mui/material';
import BaseModal from '../../../components/BaseModal';

interface CreateAlbumModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (albumData: any) => void;
}

export const CreateAlbumModal: React.FC<CreateAlbumModalProps> = ({ open, onClose, onSave }) => {
  const [title, setTitle] = useState('');
  const [eventName, setEventName] = useState('');
  const [date, setDate] = useState('');
  const [creator, setCreator] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !eventName || !date) {
      setError('Please fill out all required fields.');
      return;
    }
    setError(null);

    onSave({
      title,
      eventName,
      date,
      photoCount: 0,
      creator: creator || 'Admin User',
    });

    setTitle('');
    setEventName('');
    setDate('');
    setCreator('');
  };

  return (
    <BaseModal
      open={open}
      onClose={onClose}
      onSave={handleSubmit}
      title="Create Photo Album"
      description="Create a new album folder to categorize event photo uploads."
      maxWidth="md"
      saveLabel="Create Album"
    >
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Grid container spacing={2} sx={{ mt: 0.5 }}>
        <Grid size={{ xs: 12 }}>
          <TextField
            required
            fullWidth
            label="Album Title"
            placeholder="Worship Concert Highlights 2026"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            required
            fullWidth
            label="Event Name"
            placeholder="Worship Concert"
            value={eventName}
            onChange={(e) => setEventName(e.target.value)}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            required
            fullWidth
            type="date"
            label="Event Date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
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
            label="Uploaded By / Author"
            placeholder="Sarah Jenkins"
            value={creator}
            onChange={(e) => setCreator(e.target.value)}
          />
        </Grid>
      </Grid>
    </BaseModal>
  );
};

export default CreateAlbumModal;



import React, { useState } from 'react';
import { Grid, TextField, MenuItem, Alert } from '@mui/material';
import BaseModal from '../../../components/BaseModal';

interface LiveStreamModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (streamData: any) => void;
}

export const LiveStreamModal: React.FC<LiveStreamModalProps> = ({ open, onClose, onSave }) => {
  const [title, setTitle] = useState('');
  const [platform, setPlatform] = useState('YouTube');
  const [streamUrl, setStreamUrl] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !streamUrl) {
      setError('Please fill out all required fields.');
      return;
    }
    setError(null);

    onSave({
      title,
      platform,
      streamUrl,
    });

    setTitle('');
    setPlatform('YouTube');
    setStreamUrl('');
  };

  return (
    <BaseModal
      open={open}
      onClose={onClose}
      onSave={handleSubmit}
      title="Configure Live Stream"
      description="Enter stream endpoints to broadcast video/audio directly to your social platforms."
      maxWidth="md"
      saveLabel="Launch Stream"
    >
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Grid container spacing={2} sx={{ mt: 0.5 }}>
        <Grid size={{ xs: 12 }}>
          <TextField
            required
            fullWidth
            label="Live Stream Title / Event"
            placeholder="Sunday Worship Stream - June 28"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 4 }}>
          <TextField
            fullWidth
            select
            label="Streaming Platform"
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
          >
            <MenuItem value="YouTube">YouTube Live</MenuItem>
            <MenuItem value="Facebook">Facebook Live</MenuItem>
            <MenuItem value="RTMP">Custom RTMP Server</MenuItem>
            <MenuItem value="Vimeo">Vimeo Enterprise</MenuItem>
          </TextField>
        </Grid>
        <Grid size={{ xs: 12, sm: 8 }}>
          <TextField
            required
            fullWidth
            label="Server URL / Stream Link"
            placeholder="rtmp://a.rtmp.youtube.com/live2"
            value={streamUrl}
            onChange={(e) => setStreamUrl(e.target.value)}
          />
        </Grid>
      </Grid>
    </BaseModal>
  );
};

export default LiveStreamModal;



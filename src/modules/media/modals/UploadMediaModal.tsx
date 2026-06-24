import React, { useState } from 'react';
import { Grid, TextField, MenuItem, Button, Box, Typography, Alert } from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import BaseModal from '../../../components/BaseModal';

interface UploadMediaModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (mediaData: any) => void;
}

export const UploadMediaModal: React.FC<UploadMediaModalProps> = ({ open, onClose, onSave }) => {
  const [title, setTitle] = useState('');
  const [speaker, setSpeaker] = useState('');
  const [category, setCategory] = useState('Sermon');
  const [duration, setDuration] = useState('30:00');
  const [fileName, setFileName] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !speaker) {
      setError('Please fill out all required fields.');
      return;
    }
    setError(null);

    onSave({
      title,
      speaker,
      date: new Date().toISOString().split('T')[0],
      duration,
      category,
    });

    setTitle('');
    setSpeaker('');
    setCategory('Sermon');
    setDuration('30:00');
    setFileName('');
  };

  const handleSimulateFileSelect = () => {
    setFileName('sermon_recording_2026_06.mp3 (12.4 MB)');
  };

  return (
    <BaseModal
      open={open}
      onClose={onClose}
      onSave={handleSubmit}
      title="Upload Media Asset"
      description="Upload recorded sermons, worship music tracks, or promotional video announcements."
      maxWidth="lg"
      saveLabel="Publish Media"
    >
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Grid container spacing={3} sx={{ mt: 0.5 }}>
        {/* Form Fields */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12 }}>
              <TextField
                required
                fullWidth
                label="Media Title"
                placeholder="Walking in Truth & Faith"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <TextField
                required
                fullWidth
                label="Speaker / Presenter"
                placeholder="Pastor David Vance"
                value={speaker}
                onChange={(e) => setSpeaker(e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                select
                label="Media Category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <MenuItem value="Sermon">Sermon</MenuItem>
                <MenuItem value="Music">Worship / Choir</MenuItem>
                <MenuItem value="Promo">Promo Video</MenuItem>
                <MenuItem value="Update">Weekly Update</MenuItem>
              </TextField>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Duration (MM:SS)"
                placeholder="42:15"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
              />
            </Grid>
          </Grid>
        </Grid>

        {/* Drag and Drop File Upload Area */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Box
            sx={{
              border: '2px dashed #cbd5e1',
              borderRadius: 2,
              p: 4,
              textAlign: 'center',
              bgcolor: '#f8fafc',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              minHeight: 180,
            }}
          >
            <CloudUploadIcon sx={{ fontSize: 48, color: 'text.disabled', mb: 1.5 }} />
            <Typography variant="body2" color="text.primary" gutterBottom sx={{ fontWeight: 600 }}>
              Drag & drop media file here
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ mb: 2 }}>
              Supports MP3, WAV, MP4 up to 500 MB
            </Typography>
            <Button variant="outlined" size="small" onClick={handleSimulateFileSelect}>
              Select File
            </Button>
            {fileName && (
              <Typography variant="caption" color="success.main" sx={{ mt: 2, fontWeight: 600 }}>
                ✓ Selected: {fileName}
              </Typography>
            )}
          </Box>
        </Grid>
      </Grid>
    </BaseModal>
  );
};

export default UploadMediaModal;



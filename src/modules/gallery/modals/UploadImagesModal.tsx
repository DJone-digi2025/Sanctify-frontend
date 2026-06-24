import React, { useState } from 'react';
import { Grid, TextField, MenuItem, Button, Box, Typography, Alert } from '@mui/material';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import BaseModal from '../../../components/BaseModal';

interface UploadImagesModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (imagesData: any) => void;
}

export const UploadImagesModal: React.FC<UploadImagesModalProps> = ({ open, onClose, onSave }) => {
  const [albumId, setAlbumId] = useState('1');
  const [photosCount, setPhotosCount] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (photosCount === 0) {
      setError('Please select at least one photo.');
      return;
    }
    setError(null);

    onSave({
      albumId,
      photosCount,
    });

    setAlbumId('1');
    setPhotosCount(0);
  };

  const handleSimulateAddPhotos = () => {
    setPhotosCount(12); // Simulate selecting 12 photos
  };

  return (
    <BaseModal
      open={open}
      onClose={onClose}
      onSave={handleSubmit}
      title="Upload Photos"
      description="Select and upload multiple image files to associate with an existing event album."
      maxWidth="md"
      saveLabel="Upload Photos"
    >
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Grid container spacing={2} sx={{ mt: 0.5 }}>
        <Grid size={{ xs: 12 }}>
          <TextField
            fullWidth
            select
            label="Target Photo Album"
            value={albumId}
            onChange={(e) => setAlbumId(e.target.value)}
          >
            <MenuItem value="1">Easter Sunday Worship 2026</MenuItem>
            <MenuItem value="2">Summer Youth Retreat camp</MenuItem>
            <MenuItem value="3">Food Drive Outreach Program</MenuItem>
            <MenuItem value="4">Sunday School Picnic Day</MenuItem>
          </TextField>
        </Grid>
        <Grid size={{ xs: 12 }}>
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
              minHeight: 160,
            }}
          >
            <PhotoCameraIcon sx={{ fontSize: 40, color: 'text.disabled', mb: 1.5 }} />
            <Typography variant="body2" color="text.primary" gutterBottom sx={{ fontWeight: 600 }}>
              Drag photos here or click to browse
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ mb: 2 }}>
              Supports PNG, JPG, WEBP up to 10 MB per file
            </Typography>
            <Button variant="outlined" size="small" onClick={handleSimulateAddPhotos}>
              Choose Files
            </Button>
            {photosCount > 0 && (
              <Typography variant="caption" color="success.main" sx={{ mt: 2, fontWeight: 600 }}>
                ✓ {photosCount} photos staged for upload
              </Typography>
            )}
          </Box>
        </Grid>
      </Grid>
    </BaseModal>
  );
};

export default UploadImagesModal;



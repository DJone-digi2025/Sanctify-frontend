import React, { useState } from 'react';
import { Grid, TextField, MenuItem, Alert } from '@mui/material';
import BaseModal from '../../../components/BaseModal';

interface AddAssetModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (assetData: any) => void;
}

export const AddAssetModal: React.FC<AddAssetModalProps> = ({ open, onClose, onSave }) => {
  const [assetName, setAssetName] = useState('');
  const [serialNo, setSerialNo] = useState('');
  const [category, setCategory] = useState('Electronics');
  const [condition, setCondition] = useState('Good');
  const [location, setLocation] = useState('');
  const [status, setStatus] = useState('Storage');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!assetName || !serialNo || !location) {
      setError('Please fill out all required fields.');
      return;
    }
    setError(null);

    onSave({
      assetName,
      serialNo,
      category,
      condition,
      location,
      status,
    });

    setAssetName('');
    setSerialNo('');
    setCategory('Electronics');
    setCondition('Good');
    setLocation('');
    setStatus('Storage');
  };

  return (
    <BaseModal
      open={open}
      onClose={onClose}
      onSave={handleSubmit}
      title="Add Capital Asset"
      description="Register sound equipment, furniture, fixtures, and laptops inside Sanctify assets registry."
      maxWidth="md"
      saveLabel="Register Asset"
    >
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Grid container spacing={2} sx={{ mt: 0.5 }}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            required
            fullWidth
            label="Asset / Equipment Name"
            placeholder="Yamaha Keyboard P-125"
            value={assetName}
            onChange={(e) => setAssetName(e.target.value)}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            required
            fullWidth
            label="Serial / Model Number"
            placeholder="YMH-998822"
            value={serialNo}
            onChange={(e) => setSerialNo(e.target.value)}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            select
            label="Asset Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <MenuItem value="Audio/Visual">Audio/Visual</MenuItem>
            <MenuItem value="Electronics">Electronics</MenuItem>
            <MenuItem value="Furniture">Furniture</MenuItem>
            <MenuItem value="Appliances">Appliances</MenuItem>
            <MenuItem value="Instruments">Instruments</MenuItem>
          </TextField>
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            select
            label="Condition"
            value={condition}
            onChange={(e) => setCondition(e.target.value)}
          >
            <MenuItem value="Excellent">Excellent</MenuItem>
            <MenuItem value="Good">Good</MenuItem>
            <MenuItem value="Fair">Fair</MenuItem>
            <MenuItem value="Requires Repair">Requires Repair</MenuItem>
          </TextField>
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            required
            fullWidth
            label="Storage / Assigned Location"
            placeholder="Sanctuary Stage Left"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            select
            label="Initial Status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <MenuItem value="In Use">In Use</MenuItem>
            <MenuItem value="Storage">Storage</MenuItem>
            <MenuItem value="Checked Out">Checked Out</MenuItem>
          </TextField>
        </Grid>
      </Grid>
    </BaseModal>
  );
};

export default AddAssetModal;



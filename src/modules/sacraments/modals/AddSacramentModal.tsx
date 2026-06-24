import React, { useState } from 'react';
import { Grid, TextField, MenuItem, Alert } from '@mui/material';
import BaseModal from '../../../components/BaseModal';

interface AddSacramentModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (sacramentData: any) => void;
}

export const AddSacramentModal: React.FC<AddSacramentModalProps> = ({ open, onClose, onSave }) => {
  const [type, setType] = useState('Baptism');
  const [candidateName, setCandidateName] = useState('');
  const [dateCelebrated, setDateCelebrated] = useState(new Date().toISOString().split('T')[0]);
  const [minister, setMinister] = useState('');
  const [certificateNo, setCertificateNo] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!candidateName || !minister || !certificateNo) {
      setError('Please fill out all required fields.');
      return;
    }
    setError(null);

    onSave({
      type,
      candidateName,
      dateCelebrated,
      minister,
      certificateNo,
    });

    setType('Baptism');
    setCandidateName('');
    setDateCelebrated(new Date().toISOString().split('T')[0]);
    setMinister('');
    setCertificateNo('');
  };

  return (
    <BaseModal
      open={open}
      onClose={onClose}
      onSave={handleSubmit}
      title="Record Sacrament Ceremony"
      description="Add a new entry to the baptismal, matrimonial, or communion registry."
      maxWidth="md"
      saveLabel="Record Sacrament"
    >
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Grid container spacing={2} sx={{ mt: 0.5 }}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            select
            label="Sacrament Type"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <MenuItem value="Baptism">Baptism</MenuItem>
            <MenuItem value="Wedding">Holy Matrimony (Wedding)</MenuItem>
            <MenuItem value="First Communion">First Holy Communion</MenuItem>
            <MenuItem value="Confirmation">Confirmation</MenuItem>
          </TextField>
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            required
            fullWidth
            label="Candidate / Couple Name"
            placeholder="Liam Matthew Ross"
            value={candidateName}
            onChange={(e) => setCandidateName(e.target.value)}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            required
            fullWidth
            type="date"
            label="Celebrated Date"
            value={dateCelebrated}
            onChange={(e) => setDateCelebrated(e.target.value)}
            slotProps={{
              inputLabel: {
                shrink: true,
              },
            }}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            required
            fullWidth
            label="Officiating Minister"
            placeholder="Pastor David Vance"
            value={minister}
            onChange={(e) => setMinister(e.target.value)}
          />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <TextField
            required
            fullWidth
            label="Certificate Registry Number"
            placeholder="BAP-2026-088"
            value={certificateNo}
            onChange={(e) => setCertificateNo(e.target.value)}
          />
        </Grid>
      </Grid>
    </BaseModal>
  );
};

export default AddSacramentModal;

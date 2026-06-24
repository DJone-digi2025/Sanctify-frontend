import React, { useState } from 'react';
import { Grid, TextField, MenuItem, Alert } from '@mui/material';
import BaseModal from '../../../components/BaseModal';

interface AddVolunteerModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (volunteerData: any) => void;
}

export const AddVolunteerModal: React.FC<AddVolunteerModalProps> = ({ open, onClose, onSave }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [ministry, setMinistry] = useState('Outreach');
  const [availability, setAvailability] = useState('Sunday Mornings');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email) {
      setError('Please fill out all required fields.');
      return;
    }
    setError(null);
    
    onSave({
      fullName,
      email,
      phone,
      ministry,
      availability,
    });

    setFullName('');
    setEmail('');
    setPhone('');
    setMinistry('Outreach');
    setAvailability('Sunday Mornings');
  };

  return (
    <BaseModal
      open={open}
      onClose={onClose}
      onSave={handleSubmit}
      title="Register Volunteer"
      description="Create a volunteer profile and link their weekly availability."
      maxWidth="md"
      saveLabel="Register Volunteer"
    >
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Grid container spacing={2} sx={{ mt: 0.5 }}>
        <Grid size={{ xs: 12 }}>
          <TextField
            required
            fullWidth
            label="Full Name"
            placeholder="Jane Smith"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            required
            fullWidth
            label="Email Address"
            placeholder="jane.s@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            label="Phone"
            placeholder="(555) 123-4455"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            select
            label="Ministry Assignment"
            value={ministry}
            onChange={(e) => setMinistry(e.target.value)}
          >
            <MenuItem value="AV Team">Audio/Visual (AV)</MenuItem>
            <MenuItem value="Youth Ministry">Youth Ministry</MenuItem>
            <MenuItem value="Worship / Choir">Worship / Choir</MenuItem>
            <MenuItem value="Greeters Team">Greeters Team</MenuItem>
            <MenuItem value="Outreach">Outreach Team</MenuItem>
          </TextField>
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            select
            label="Availability"
            value={availability}
            onChange={(e) => setAvailability(e.target.value)}
          >
            <MenuItem value="Sunday Mornings">Sunday Mornings</MenuItem>
            <MenuItem value="Sunday Evenings">Sunday Evenings</MenuItem>
            <MenuItem value="Saturdays">Saturdays</MenuItem>
            <MenuItem value="Weekday Evenings">Weekday Evenings</MenuItem>
            <MenuItem value="Flexible">Flexible / On-call</MenuItem>
          </TextField>
        </Grid>
      </Grid>
    </BaseModal>
  );
};

export default AddVolunteerModal;



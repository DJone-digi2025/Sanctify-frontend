import React, { useState } from 'react';
import { Grid, TextField, MenuItem, Alert } from '@mui/material';
import BaseModal from '../../../components/BaseModal';

interface AddIndividualModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (memberData: any) => void;
}

export const AddIndividualModal: React.FC<AddIndividualModalProps> = ({ open, onClose, onSave }) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('General Member');
  const [status, setStatus] = useState('Active');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Validate placeholders
    if (!firstName || !lastName || !email) {
      setError('Please fill out all required fields (First Name, Last Name, Email).');
      return;
    }
    setError(null);
    
    onSave({
      fullName: `${firstName} ${lastName}`,
      email,
      phone,
      joinedDate: new Date().toISOString().split('T')[0],
      status,
      role,
    });
    
    // Reset fields
    setFirstName('');
    setLastName('');
    setEmail('');
    setPhone('');
    setRole('General Member');
    setStatus('Active');
  };

  return (
    <BaseModal
      open={open}
      onClose={onClose}
      onSave={handleSubmit}
      title="Add Individual Member"
      description="Register a new individual inside the Sanctify congregation registry."
      maxWidth="md"
      saveLabel="Register Member"
    >
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Grid container spacing={2} sx={{ mt: 0.5 }}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            required
            fullWidth
            label="First Name"
            placeholder="John"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            required
            fullWidth
            label="Last Name"
            placeholder="Doe"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            required
            fullWidth
            label="Email Address"
            type="email"
            placeholder="john.doe@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            label="Phone Number"
            placeholder="(555) 123-4567"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            select
            label="Ministry / Role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <MenuItem value="General Member">General Member</MenuItem>
            <MenuItem value="Choir Lead">Choir Lead</MenuItem>
            <MenuItem value="Worship Leader">Worship Leader</MenuItem>
            <MenuItem value="Youth Staff">Youth Staff</MenuItem>
            <MenuItem value="Finance Trustee">Finance Trustee</MenuItem>
            <MenuItem value="Sunday School Teacher">Sunday School Teacher</MenuItem>
          </TextField>
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            select
            label="Roster Status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <MenuItem value="Active">Active</MenuItem>
            <MenuItem value="Pending">Pending</MenuItem>
            <MenuItem value="Inactive">Inactive</MenuItem>
          </TextField>
        </Grid>
      </Grid>
    </BaseModal>
  );
};

export default AddIndividualModal;



import React, { useState } from 'react';
import { Grid, TextField, Alert } from '@mui/material';
import BaseModal from '../../../components/BaseModal';

interface AddFamilyModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (familyData: any) => void;
}

export const AddFamilyModal: React.FC<AddFamilyModalProps> = ({ open, onClose, onSave }) => {
  const [familyName, setFamilyName] = useState('');
  const [primaryContact, setPrimaryContact] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [memberCount, setMemberCount] = useState(2);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!familyName || !primaryContact || !email) {
      setError('Please fill out all required fields.');
      return;
    }
    setError(null);
    
    onSave({
      familyName,
      primaryContact,
      email,
      phone,
      memberCount,
    });

    setFamilyName('');
    setPrimaryContact('');
    setEmail('');
    setPhone('');
    setMemberCount(2);
  };

  return (
    <BaseModal
      open={open}
      onClose={onClose}
      onSave={handleSubmit}
      title="Add Family Household"
      description="Register a new household unit to track family associations together."
      maxWidth="md"
      saveLabel="Create Household"
    >
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Grid container spacing={2} sx={{ mt: 0.5 }}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            required
            fullWidth
            label="Family / Household Name"
            placeholder="Smith Household"
            value={familyName}
            onChange={(e) => setFamilyName(e.target.value)}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            required
            fullWidth
            label="Primary Contact Person"
            placeholder="Robert Smith"
            value={primaryContact}
            onChange={(e) => setPrimaryContact(e.target.value)}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            required
            fullWidth
            label="Primary Email"
            placeholder="robert.smith@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            label="Phone"
            placeholder="(555) 019-2233"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <TextField
            fullWidth
            type="number"
            label="Total Members in Household"
            value={memberCount}
            onChange={(e) => setMemberCount(parseInt(e.target.value) || 1)}
          />
        </Grid>
      </Grid>
    </BaseModal>
  );
};

export default AddFamilyModal;



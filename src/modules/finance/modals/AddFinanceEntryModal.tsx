import React, { useState } from 'react';
import { Grid, TextField, MenuItem, InputAdornment, Alert } from '@mui/material';
import BaseModal from '../../../components/BaseModal';

interface AddFinanceEntryModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (financeData: any) => void;
}

export const AddFinanceEntryModal: React.FC<AddFinanceEntryModalProps> = ({ open, onClose, onSave }) => {
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [type, setType] = useState<'Income' | 'Expense'>('Income');
  const [category, setCategory] = useState('Offerings');
  const [amount, setAmount] = useState('');
  const [reference, setReference] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !amount || !reference) {
      setError('Please fill out all required fields.');
      return;
    }

    const numericAmount = parseFloat(amount);
    if (isNaN(numericAmount) || numericAmount <= 0) {
      setError('Please enter a valid positive amount.');
      return;
    }
    setError(null);

    onSave({
      date,
      description,
      type,
      category,
      amount: numericAmount,
      reference,
    });

    setDescription('');
    setDate(new Date().toISOString().split('T')[0]);
    setType('Income');
    setCategory('Offerings');
    setAmount('');
    setReference('');
  };

  return (
    <BaseModal
      open={open}
      onClose={onClose}
      onSave={handleSubmit}
      title="Record Financial Transaction"
      description="Log contribution tithes, mission events intake, utilities expenditures, or supplies receipts."
      maxWidth="md"
      saveLabel="Record Entry"
    >
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Grid container spacing={2} sx={{ mt: 0.5 }}>
        <Grid size={{ xs: 12, sm: 8 }}>
          <TextField
            required
            fullWidth
            label="Transaction Description"
            placeholder="Weekly Sunday Service Tithing / Choir Robes Printing"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 4 }}>
          <TextField
            required
            fullWidth
            type="date"
            label="Transaction Date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            slotProps={{
              inputLabel: {
                shrink: true,
              },
            }}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            select
            label="Transaction Type"
            value={type}
            onChange={(e) => setType(e.target.value as 'Income' | 'Expense')}
          >
            <MenuItem value="Income">Income / Intake</MenuItem>
            <MenuItem value="Expense">Expense / Payout</MenuItem>
          </TextField>
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            select
            label="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {type === 'Income' ? (
              <>
                <MenuItem value="Offerings">General Offerings</MenuItem>
                <MenuItem value="Tithes">Tithes</MenuItem>
                <MenuItem value="Donation">Charitable Donation</MenuItem>
                <MenuItem value="Events">Special Events</MenuItem>
              </>
            ) : (
              <>
                <MenuItem value="Utilities">Campus Utilities</MenuItem>
                <MenuItem value="Education">Education Resources</MenuItem>
                <MenuItem value="Equipment">Supplies & Equipment</MenuItem>
                <MenuItem value="Salaries">Payroll / Compensation</MenuItem>
              </>
            )}
          </TextField>
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            required
            fullWidth
            type="number"
            label="Transaction Amount"
            placeholder="150.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            slotProps={{
              input: {
                startAdornment: <InputAdornment position="start">$</InputAdornment>,
              },
            }}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            required
            fullWidth
            label="Reference / Invoice No."
            placeholder="DEP-88229 or INV-293"
            value={reference}
            onChange={(e) => setReference(e.target.value)}
          />
        </Grid>
      </Grid>
    </BaseModal>
  );
};

export default AddFinanceEntryModal;



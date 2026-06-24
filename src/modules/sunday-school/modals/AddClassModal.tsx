import React, { useState } from 'react';
import { Grid, TextField, MenuItem, Alert } from '@mui/material';
import BaseModal from '../../../components/BaseModal';

interface AddClassModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (classData: any) => void;
}

export const AddClassModal: React.FC<AddClassModalProps> = ({ open, onClose, onSave }) => {
  const [className, setClassName] = useState('');
  const [gradeLevel, setGradeLevel] = useState('Primary (Grades 1-3)');
  const [teacher, setTeacher] = useState('');
  const [classroom, setClassroom] = useState('');
  const [studentsCount, setStudentsCount] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!className || !teacher || !classroom) {
      setError('Please fill out all required fields.');
      return;
    }
    setError(null);

    onSave({
      className,
      gradeLevel,
      teacher,
      enrollmentCount: parseInt(studentsCount) || 0,
      classroom,
    });

    setClassName('');
    setGradeLevel('Primary (Grades 1-3)');
    setTeacher('');
    setClassroom('');
    setStudentsCount('');
  };

  return (
    <BaseModal
      open={open}
      onClose={onClose}
      onSave={handleSubmit}
      title="Create Sunday School Class"
      description="Configure a new educational class, lead catechist, and classroom designation."
      maxWidth="md"
      saveLabel="Create Class"
    >
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Grid container spacing={2} sx={{ mt: 0.5 }}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            required
            fullWidth
            label="Class Name"
            placeholder="Faith Explorers"
            value={className}
            onChange={(e) => setClassName(e.target.value)}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            select
            label="Grade / Age Group"
            value={gradeLevel}
            onChange={(e) => setGradeLevel(e.target.value)}
          >
            <MenuItem value="Pre-K (Ages 3-5)">Pre-K (Ages 3-5)</MenuItem>
            <MenuItem value="Primary (Grades 1-3)">Primary (Grades 1-3)</MenuItem>
            <MenuItem value="Intermediate (Grades 4-6)">Intermediate (Grades 4-6)</MenuItem>
            <MenuItem value="Junior High (Grades 7-9)">Junior High (Grades 7-9)</MenuItem>
            <MenuItem value="High School (Grades 10-12)">High School (Grades 10-12)</MenuItem>
          </TextField>
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            required
            fullWidth
            label="Lead Teacher / Roster Head"
            placeholder="Amanda Ross"
            value={teacher}
            onChange={(e) => setTeacher(e.target.value)}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            required
            fullWidth
            label="Classroom Location"
            placeholder="Room 102 / Youth Hall"
            value={classroom}
            onChange={(e) => setClassroom(e.target.value)}
          />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <TextField
            fullWidth
            type="number"
            label="Initial Enrolled Students"
            placeholder="0"
            value={studentsCount}
            onChange={(e) => setStudentsCount(e.target.value)}
          />
        </Grid>
      </Grid>
    </BaseModal>
  );
};

export default AddClassModal;

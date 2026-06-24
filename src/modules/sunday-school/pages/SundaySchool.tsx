import React, { useState } from 'react';
import {
  School as SchoolIcon,
  People as PeopleIcon,
  Person as PersonIcon,
  HowToReg as HowToRegIcon,
} from '@mui/icons-material';
import ModulePageTemplate from '../../../components/ModulePageTemplate';
import type { ColumnConfig, HeaderAction } from '../../../components/ModulePageTemplate';
import AddClassModal from '../modals/AddClassModal';

interface SundaySchoolRecord {
  id: string;
  className: string;
  gradeLevel: string;
  teacher: string;
  enrollmentCount: number;
  classroom: string;
}

const columns: ColumnConfig<SundaySchoolRecord>[] = [
  { id: 'className', label: 'Class Name', minWidth: 180 },
  { id: 'gradeLevel', label: 'Grade / Age Group', minWidth: 150 },
  { id: 'teacher', label: 'Lead Teacher', minWidth: 150 },
  { id: 'enrollmentCount', label: 'Enrollment Count', minWidth: 120, align: 'center' },
  { id: 'classroom', label: 'Room / Location', minWidth: 120 },
];

const initialClasses: SundaySchoolRecord[] = [
  { id: '1', className: 'Little Lambs', gradeLevel: 'Pre-K (Ages 3-5)', teacher: 'Sarah Jenkins', enrollmentCount: 18, classroom: 'Room 101-A' },
  { id: '2', className: 'Faith Explorers', gradeLevel: 'Elementary (Grades 1-3)', teacher: 'Amanda Ross', enrollmentCount: 22, classroom: 'Room 102' },
  { id: '3', className: 'Covenant Kids', gradeLevel: 'Intermediate (Grades 4-6)', teacher: 'Jeffrey Smith', enrollmentCount: 15, classroom: 'Youth Hall West' },
  { id: '4', className: 'Teen Discipleship', gradeLevel: 'Junior High (Grades 7-9)', teacher: 'Pastor David Vance', enrollmentCount: 12, classroom: 'Youth Fellowship Room' },
];

export const SundaySchool: React.FC = () => {
  const [classes, setClasses] = useState<SundaySchoolRecord[]>(initialClasses);
  const [modalOpen, setModalOpen] = useState(false);

  const handleOpenModal = () => {
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
  };

  const handleSaveClass = (newClass: Omit<SundaySchoolRecord, 'id'>) => {
    const record: SundaySchoolRecord = {
      id: String(classes.length + 1),
      ...newClass,
    };
    setClasses([record, ...classes]);
    setModalOpen(false);
  };

  const actions: HeaderAction[] = [
    {
      label: 'New Class',
      icon: <SchoolIcon />,
      onClick: handleOpenModal,
    },
  ];

  const kpis = [
    { title: 'Classes', value: '12', trend: '+1 new', subtext: 'this month', icon: <SchoolIcon />, color: 'primary' },
    { title: 'Students', value: '186', trend: '+15%', subtext: 'active count', icon: <PeopleIcon />, color: 'success' },
    { title: 'Teachers', value: '8', trend: 'Active', subtext: 'staff guides', icon: <PersonIcon />, color: 'info' },
    { title: 'Attendance', value: '92%', trend: '+3%', subtext: 'average rate', icon: <HowToRegIcon />, color: 'warning' },
  ];

  return (
    <>
      <ModulePageTemplate<SundaySchoolRecord>
        title="Sunday School & Christian Education"
        subtitle="Organize Sunday classes, assign volunteer teachers, track enrollments, and coordinate classroom allocations."
        searchPlaceholder="Search classes or teachers..."
        columns={columns}
        initialData={classes}
        actions={actions}
        kpis={kpis}
        emptyStateTitle="No classes scheduled"
        emptyStateDescription="Setup your education roster. Create a Sunday school class to start registering children."
      />
      <AddClassModal
        open={modalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveClass}
      />
    </>
  );
};

export default SundaySchool;



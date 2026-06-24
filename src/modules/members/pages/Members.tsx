import React, { useState } from 'react';
import { Chip } from '@mui/material';
import {
  PersonAdd as PersonAddIcon,
  GroupAdd as GroupAddIcon,
  VolunteerActivism as VolunteerIcon,
  People as PeopleIcon,
  Home as HomeIcon,
  Star as StarIcon,
} from '@mui/icons-material';
import ModulePageTemplate from '../../../components/ModulePageTemplate';
import type { ColumnConfig, HeaderAction, KpiCardConfig } from '../../../components/ModulePageTemplate';

import AddIndividualModal from '../modals/AddIndividualModal';
import AddFamilyModal from '../modals/AddFamilyModal';
import AddVolunteerModal from '../modals/AddVolunteerModal';

interface MemberRecord {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  joinedDate: string;
  status: 'Active' | 'Inactive' | 'Pending';
  role: string;
}

const columns: ColumnConfig<MemberRecord>[] = [
  { id: 'fullName', label: 'Full Name', minWidth: 160 },
  { id: 'email', label: 'Email Address', minWidth: 180 },
  { id: 'phone', label: 'Phone Number', minWidth: 130 },
  { id: 'joinedDate', label: 'Joined Date', minWidth: 120 },
  { id: 'role', label: 'Role/Ministry', minWidth: 130 },
  {
    id: 'status',
    label: 'Status',
    minWidth: 110,
    render: (row) => {
      const colorMap = {
        Active: 'success' as const,
        Inactive: 'default' as const,
        Pending: 'warning' as const,
      };
      return (
        <Chip
          label={row.status}
          size="small"
          color={colorMap[row.status]}
          variant="filled"
        />
      );
    },
  },
];

const initialMembers: MemberRecord[] = [
  { id: '1', fullName: 'Alice Johnson', email: 'alice.j@example.com', phone: '(555) 019-2834', joinedDate: '2022-04-12', status: 'Active', role: 'Choir Lead' },
  { id: '2', fullName: 'Robert Miller', email: 'robert.m@example.com', phone: '(555) 014-9988', joinedDate: '2023-01-19', status: 'Active', role: 'Worship Leader' },
  { id: '3', fullName: 'Emily Davis', email: 'emily.d@example.com', phone: '(555) 018-7711', joinedDate: '2024-11-05', status: 'Pending', role: 'Youth Staff' },
  { id: '4', fullName: 'Daniel Craig', email: 'daniel.c@example.com', phone: '(555) 012-3456', joinedDate: '2021-08-30', status: 'Active', role: 'Finance Trustee' },
  { id: '5', fullName: 'Sophia Loren', email: 'sophia.l@example.com', phone: '(555) 016-5544', joinedDate: '2025-05-15', status: 'Inactive', role: 'General Member' },
];

export const Members: React.FC = () => {
  const [members, setMembers] = useState<MemberRecord[]>(initialMembers);
  const [individualOpen, setIndividualOpen] = useState(false);
  const [familyOpen, setFamilyOpen] = useState(false);
  const [volunteerOpen, setVolunteerOpen] = useState(false);

  const handleSaveIndividual = (data: any) => {
    const newMember: MemberRecord = {
      id: String(members.length + 1),
      ...data,
    };
    setMembers([newMember, ...members]);
    setIndividualOpen(false);
    console.log('Registered individual:', data);
  };

  const handleSaveFamily = (data: any) => {
    setFamilyOpen(false);
    console.log('Registered Family Household:', data);
  };

  const handleSaveVolunteer = (data: any) => {
    setVolunteerOpen(false);
    console.log('Registered Volunteer:', data);
  };

  const actions: HeaderAction[] = [
    {
      label: 'Add Individual',
      icon: <PersonAddIcon />,
      onClick: () => setIndividualOpen(true),
    },
    {
      label: 'Add Family',
      icon: <GroupAddIcon />,
      onClick: () => setFamilyOpen(true),
      variant: 'outlined',
    },
    {
      label: 'Add Volunteer',
      icon: <VolunteerIcon />,
      onClick: () => setVolunteerOpen(true),
      variant: 'outlined',
    },
  ];

  const kpis: KpiCardConfig[] = [
    { title: 'Total Members', value: '1,248', trend: '+12.4%', subtext: 'active roster', icon: <PeopleIcon fontSize="small" />, color: 'primary' },
    { title: 'Families', value: '412', trend: '+4.2%', subtext: 'registered units', icon: <HomeIcon fontSize="small" />, color: 'info' },
    { title: 'Volunteers', value: '184', trend: '+8.1%', subtext: 'active ministries', icon: <VolunteerIcon fontSize="small" />, color: 'warning' },
    { title: 'New Members', value: '32', trend: 'Joined', subtext: 'this week', icon: <StarIcon fontSize="small" />, color: 'success' },
  ];

  return (
    <>
      <ModulePageTemplate<MemberRecord>
        title="Member Administration"
        subtitle="Search, register, filter, and manage church members and their active roles in ministries."
        searchPlaceholder="Search members by name, email or role..."
        columns={columns}
        initialData={members}
        actions={actions}
        kpis={kpis}
        emptyStateTitle="No members registered"
        emptyStateDescription="Your database is empty. Add a member to build out your congregation register."
      />

      <AddIndividualModal
        open={individualOpen}
        onClose={() => setIndividualOpen(false)}
        onSave={handleSaveIndividual}
      />
      <AddFamilyModal
        open={familyOpen}
        onClose={() => setFamilyOpen(false)}
        onSave={handleSaveFamily}
      />
      <AddVolunteerModal
        open={volunteerOpen}
        onClose={() => setVolunteerOpen(false)}
        onSave={handleSaveVolunteer}
      />
    </>
  );
};

export default Members;

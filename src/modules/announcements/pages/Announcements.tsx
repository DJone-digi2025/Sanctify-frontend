import React, { useState } from 'react';
import { Chip } from '@mui/material';
import {
  Campaign as CampaignIcon,
  Schedule as ScheduleIcon,
  History as ExpiredIcon,
  EditNote as DraftIcon,
} from '@mui/icons-material';
import ModulePageTemplate from '../../../components/ModulePageTemplate';
import type { ColumnConfig, HeaderAction, KpiCardConfig } from '../../../components/ModulePageTemplate';

import AddAnnouncementModal from '../modals/AddAnnouncementModal';

interface AnnouncementRecord {
  id: string;
  title: string;
  audience: string;
  publishDate: string;
  expiryDate: string;
  status: 'Active' | 'Draft' | 'Expired';
}

const columns: ColumnConfig<AnnouncementRecord>[] = [
  { id: 'title', label: 'Announcement Title', minWidth: 220 },
  { id: 'audience', label: 'Target Audience', minWidth: 150 },
  { id: 'publishDate', label: 'Publish Date', minWidth: 120 },
  { id: 'expiryDate', label: 'Expiry Date', minWidth: 120 },
  {
    id: 'status',
    label: 'Status',
    minWidth: 100,
    render: (row) => {
      const colorMap = {
        Active: 'success' as const,
        Draft: 'warning' as const,
        Expired: 'error' as const,
      };
      return (
        <Chip
          label={row.status}
          size="small"
          color={colorMap[row.status]}
          variant="outlined"
        />
      );
    },
  },
];

const initialAnnouncements: AnnouncementRecord[] = [
  { id: '1', title: 'Summer Youth Camp Registration Open', audience: 'All Parents & Youths', publishDate: '2026-06-20', expiryDate: '2026-07-15', status: 'Active' },
  { id: '2', title: 'Weekly Bulletin & Fellowship Meal Details', audience: 'General Congregation', publishDate: '2026-06-23', expiryDate: '2026-06-29', status: 'Active' },
  { id: '3', title: 'Volunteer Sign-up for Food Drive Outreach', audience: 'Volunteers Team', publishDate: '2026-06-18', expiryDate: '2026-07-01', status: 'Active' },
  { id: '4', title: 'Sunday School Curriculum Overview Fall 2026', audience: 'Teachers & Parents', publishDate: '2026-06-25', expiryDate: '2026-09-01', status: 'Draft' },
  { id: '5', title: 'Easter Service Choir Rehearsal Schedule', audience: 'Choir Members', publishDate: '2026-03-01', expiryDate: '2026-04-06', status: 'Expired' },
];

export const Announcements: React.FC = () => {
  const [announcements, setAnnouncements] = useState<AnnouncementRecord[]>(initialAnnouncements);
  const [announcementOpen, setAnnouncementOpen] = useState(false);

  const handleSaveAnnouncement = (data: any) => {
    const newAnnouncement: AnnouncementRecord = {
      id: String(announcements.length + 1),
      ...data,
    };
    setAnnouncements([newAnnouncement, ...announcements]);
    setAnnouncementOpen(false);
    console.log('Announcement created:', data);
  };

  const actions: HeaderAction[] = [
    {
      label: 'Add Announcement',
      icon: <CampaignIcon />,
      onClick: () => setAnnouncementOpen(true),
    },
  ];

  const kpis: KpiCardConfig[] = [
    { title: 'Active Bulletins', value: '4', trend: 'Active', subtext: 'currently live', icon: <CampaignIcon fontSize="small" />, color: 'success' },
    { title: 'Scheduled', value: '2', trend: '+10%', subtext: 'pending publication', icon: <ScheduleIcon fontSize="small" />, color: 'info' },
    { title: 'Expired', value: '12', trend: 'Archived', subtext: 'historical alerts', icon: <ExpiredIcon fontSize="small" />, color: 'error' },
    { title: 'Drafts Roster', value: '3', trend: 'Draft', subtext: 'saved work in progress', icon: <DraftIcon fontSize="small" />, color: 'warning' },
  ];

  return (
    <>
      <ModulePageTemplate<AnnouncementRecord>
        title="Announcements & Broadcasts"
        subtitle="Draft and broadcast notifications to the congregation, parents, volunteers, or staff."
        searchPlaceholder="Search announcements..."
        columns={columns}
        initialData={announcements}
        actions={actions}
        kpis={kpis}
        emptyStateTitle="No announcements created"
        emptyStateDescription="Publish updates, bulletins, and special notices to keep the church community informed."
      />

      <AddAnnouncementModal
        open={announcementOpen}
        onClose={() => setAnnouncementOpen(false)}
        onSave={handleSaveAnnouncement}
      />
    </>
  );
};

export default Announcements;

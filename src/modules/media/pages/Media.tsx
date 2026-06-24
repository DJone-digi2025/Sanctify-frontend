import React, { useState } from 'react';
import { Chip } from '@mui/material';
import {
  CloudUpload as UploadIcon,
  SettingsInputAntenna as StreamIcon,
  Campaign as BroadcastIcon,
  VideoLibrary as VideoIcon,
  Router as RouterIcon,
  Storage as StorageIcon,
} from '@mui/icons-material';
import ModulePageTemplate from '../../../components/ModulePageTemplate';
import type { ColumnConfig, HeaderAction, KpiCardConfig } from '../../../components/ModulePageTemplate';

import UploadMediaModal from '../modals/UploadMediaModal';
import LiveStreamModal from '../modals/LiveStreamModal';
import BroadcastModal from '../modals/BroadcastModal';

interface MediaRecord {
  id: string;
  title: string;
  speaker: string;
  date: string;
  duration: string;
  category: string;
}

const columns: ColumnConfig<MediaRecord>[] = [
  { id: 'title', label: 'Media Title', minWidth: 200 },
  { id: 'speaker', label: 'Speaker / Preacher', minWidth: 150 },
  { id: 'date', label: 'Publish Date', minWidth: 120 },
  { id: 'duration', label: 'Duration', minWidth: 100 },
  {
    id: 'category',
    label: 'Category',
    minWidth: 120,
    render: (row) => (
      <Chip
        label={row.category}
        size="small"
        color={row.category === 'Sermon' ? 'primary' : 'secondary'}
        variant="outlined"
      />
    ),
  },
];

const initialMedia: MediaRecord[] = [
  { id: '1', title: 'The Power of Grace & Redemption', speaker: 'Pastor David Vance', date: '2026-06-21', duration: '42:15', category: 'Sermon' },
  { id: '2', title: 'Sunday Choir Anthem - Amazing Grace', speaker: 'Sanctuary Choir', date: '2026-06-21', duration: '05:40', category: 'Music' },
  { id: '3', title: 'Walking in Faith in Modern Times', speaker: 'Pastor David Vance', date: '2026-06-14', duration: '38:12', category: 'Sermon' },
  { id: '4', title: 'Youth Fellowship Summer Camp Intro', speaker: 'Youth Ministry', date: '2026-06-07', duration: '12:30', category: 'Promo' },
  { id: '5', title: 'Community Outreach Service Highlights', speaker: 'Outreach Team', date: '2026-05-31', duration: '08:45', category: 'Update' },
];

export const Media: React.FC = () => {
  const [media, setMedia] = useState<MediaRecord[]>(initialMedia);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [streamOpen, setStreamOpen] = useState(false);
  const [broadcastOpen, setBroadcastOpen] = useState(false);

  const handleSaveUpload = (data: any) => {
    const newMedia: MediaRecord = {
      id: String(media.length + 1),
      ...data,
    };
    setMedia([newMedia, ...media]);
    setUploadOpen(false);
    console.log('Media uploaded:', data);
  };

  const handleSaveStream = (data: any) => {
    setStreamOpen(false);
    console.log('Stream configured:', data);
  };

  const handleSaveBroadcast = (data: any) => {
    setBroadcastOpen(false);
    console.log('Broadcast registered:', data);
  };

  const actions: HeaderAction[] = [
    {
      label: 'Upload Media',
      icon: <UploadIcon />,
      onClick: () => setUploadOpen(true),
    },
    {
      label: 'Live Stream',
      icon: <StreamIcon />,
      onClick: () => setStreamOpen(true),
      variant: 'outlined',
    },
    {
      label: 'Broadcast Alert',
      icon: <BroadcastIcon />,
      onClick: () => setBroadcastOpen(true),
      variant: 'outlined',
    },
  ];

  const kpis: KpiCardConfig[] = [
    { title: 'Videos', value: '120', trend: '+15.2%', subtext: 'published library', icon: <VideoIcon fontSize="small" />, color: 'primary' },
    { title: 'Live Streams', value: '8', trend: 'Active', subtext: 'broadcasts this month', icon: <RouterIcon fontSize="small" />, color: 'info' },
    { title: 'Broadcasts', value: '18', trend: '+4.0%', subtext: 'sms & email bulletins', icon: <BroadcastIcon fontSize="small" />, color: 'warning' },
    { title: 'Storage Used', value: '142 GB', trend: '28%', subtext: 'of 500 GB total', icon: <StorageIcon fontSize="small" />, color: 'success' },
  ];

  return (
    <>
      <ModulePageTemplate<MediaRecord>
        title="Media Sermons & Assets"
        subtitle="Manage, upload and archive recorded church sermons, worship songs, and promo clips."
        searchPlaceholder="Search media archives..."
        columns={columns}
        initialData={media}
        actions={actions}
        kpis={kpis}
        emptyStateTitle="No media uploads"
        emptyStateDescription="Get started by uploading your first audio/video sermon file."
      />

      <UploadMediaModal
        open={uploadOpen}
        onClose={() => setUploadOpen(false)}
        onSave={handleSaveUpload}
      />
      <LiveStreamModal
        open={streamOpen}
        onClose={() => setStreamOpen(false)}
        onSave={handleSaveStream}
      />
      <BroadcastModal
        open={broadcastOpen}
        onClose={() => setBroadcastOpen(false)}
        onSave={handleSaveBroadcast}
      />
    </>
  );
};

export default Media;

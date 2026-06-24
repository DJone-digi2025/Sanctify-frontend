import React, { useState } from 'react';
import {
  AddAPhoto as UploadIcon,
  CreateNewFolder as CreateIcon,
  Folder as FolderIcon,
  InsertPhoto as PhotoIcon,
  CalendarMonth as CalendarIcon,
  Storage as StorageIcon,
} from '@mui/icons-material';
import ModulePageTemplate from '../../../components/ModulePageTemplate';
import type { ColumnConfig, HeaderAction, KpiCardConfig } from '../../../components/ModulePageTemplate';

import UploadImagesModal from '../modals/UploadImagesModal';
import CreateAlbumModal from '../modals/CreateAlbumModal';

interface GalleryRecord {
  id: string;
  title: string;
  eventName: string;
  date: string;
  photoCount: number;
  creator: string;
}

const columns: ColumnConfig<GalleryRecord>[] = [
  { id: 'title', label: 'Album Title', minWidth: 200 },
  { id: 'eventName', label: 'Event Name', minWidth: 180 },
  { id: 'date', label: 'Event Date', minWidth: 120 },
  { id: 'photoCount', label: 'Photos Count', minWidth: 100, align: 'center' },
  { id: 'creator', label: 'Uploaded By', minWidth: 120 },
];

const initialAlbums: GalleryRecord[] = [
  { id: '1', title: 'Easter Sunday Worship 2026', eventName: 'Easter Service', date: '2026-04-05', photoCount: 142, creator: 'Sarah Jenkins' },
  { id: '2', title: 'Summer Youth Retreat camp', eventName: 'Youth Retreat', date: '2026-06-15', photoCount: 88, creator: 'Michael Chang' },
  { id: '3', title: 'Food Drive Outreach Program', eventName: 'Community Outreach', date: '2026-05-12', photoCount: 54, creator: 'Sarah Jenkins' },
  { id: '4', title: 'Sunday School Picnic Day', eventName: 'Picnic Event', date: '2026-05-24', photoCount: 76, creator: 'Amanda Ross' },
];

export const Gallery: React.FC = () => {
  const [albums, setAlbums] = useState<GalleryRecord[]>(initialAlbums);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);

  const handleSaveUpload = (data: any) => {
    setAlbums((prev) =>
      prev.map((album) =>
        album.id === data.albumId
          ? { ...album, photoCount: album.photoCount + data.photosCount }
          : album
      )
    );
    setUploadOpen(false);
    console.log('Images uploaded:', data);
  };

  const handleSaveCreate = (data: any) => {
    const newAlbum: GalleryRecord = {
      id: String(albums.length + 1),
      ...data,
    };
    setAlbums([newAlbum, ...albums]);
    setCreateOpen(false);
    console.log('Album created:', data);
  };

  const actions: HeaderAction[] = [
    {
      label: 'Upload Images',
      icon: <UploadIcon />,
      onClick: () => setUploadOpen(true),
    },
    {
      label: 'Create Album',
      icon: <CreateIcon />,
      onClick: () => setCreateOpen(true),
      variant: 'outlined',
    },
  ];

  const kpis: KpiCardConfig[] = [
    { title: 'Total Albums', value: '24', trend: '+8.3%', subtext: 'folders created', icon: <FolderIcon fontSize="small" />, color: 'primary' },
    { title: 'Photos Count', value: '1,840', trend: '+14.2%', subtext: 'uploaded image assets', icon: <PhotoIcon fontSize="small" />, color: 'info' },
    { title: 'Linked Events', value: '16', trend: 'Active', subtext: 'associated events', icon: <CalendarIcon fontSize="small" />, color: 'warning' },
    { title: 'Disk Storage', value: '12.8 GB', trend: '12%', subtext: 'allocated space usage', icon: <StorageIcon fontSize="small" />, color: 'success' },
  ];

  return (
    <>
      <ModulePageTemplate<GalleryRecord>
        title="Photo Gallery & Albums"
        subtitle="View, publish and categorize albums capturing historical moments and events at Sanctify."
        searchPlaceholder="Search albums..."
        columns={columns}
        initialData={albums}
        actions={actions}
        kpis={kpis}
        emptyStateTitle="No albums found"
        emptyStateDescription="Scaffold an image gallery by creating your first photo album."
      />

      <UploadImagesModal
        open={uploadOpen}
        onClose={() => setUploadOpen(false)}
        onSave={handleSaveUpload}
      />
      <CreateAlbumModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onSave={handleSaveCreate}
      />
    </>
  );
};

export default Gallery;

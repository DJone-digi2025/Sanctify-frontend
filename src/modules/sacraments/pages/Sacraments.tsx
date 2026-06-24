import React, { useState } from 'react';
import { Chip } from '@mui/material';
import {
  Church as ChurchIcon,
  WaterDrop as WaterDropIcon,
  Restaurant as RestaurantIcon,
  Favorite as FavoriteIcon,
} from '@mui/icons-material';
import ModulePageTemplate from '../../../components/ModulePageTemplate';
import type { ColumnConfig, HeaderAction } from '../../../components/ModulePageTemplate';
import AddSacramentModal from '../modals/AddSacramentModal';

interface SacramentRecord {
  id: string;
  type: 'Baptism' | 'Wedding' | 'First Communion' | 'Confirmation';
  candidateName: string;
  dateCelebrated: string;
  minister: string;
  certificateNo: string;
}

const columns: ColumnConfig<SacramentRecord>[] = [
  {
    id: 'type',
    label: 'Sacrament Type',
    minWidth: 150,
    render: (row) => {
      const colorMap = {
        Baptism: 'primary' as const,
        Wedding: 'secondary' as const,
        'First Communion': 'info' as const,
        Confirmation: 'warning' as const,
      };
      return <Chip label={row.type} size="small" color={colorMap[row.type]} variant="outlined" />;
    },
  },
  { id: 'candidateName', label: 'Candidate / Couple Name', minWidth: 200 },
  { id: 'dateCelebrated', label: 'Celebration Date', minWidth: 140 },
  { id: 'minister', label: 'Officiating Minister', minWidth: 160 },
  { id: 'certificateNo', label: 'Certificate No.', minWidth: 140 },
];

const initialSacraments: SacramentRecord[] = [
  { id: '1', type: 'Baptism', candidateName: 'Liam Matthew Ross', dateCelebrated: '2026-05-10', minister: 'Pastor David Vance', certificateNo: 'BAP-2026-088' },
  { id: '2', type: 'Wedding', candidateName: 'Mark Davis & Clara Benson', dateCelebrated: '2026-06-12', minister: 'Pastor David Vance', certificateNo: 'WED-2026-012' },
  { id: '3', type: 'Confirmation', candidateName: 'Chloe Marie Jenkins', dateCelebrated: '2026-05-31', minister: 'Bishop Arthur Pendelton', certificateNo: 'CON-2026-044' },
  { id: '4', type: 'First Communion', candidateName: 'Ethan James Foster', dateCelebrated: '2026-06-07', minister: 'Reverend Thomas Moore', certificateNo: 'COM-2026-105' },
];

export const Sacraments: React.FC = () => {
  const [sacraments, setSacraments] = useState<SacramentRecord[]>(initialSacraments);
  const [modalOpen, setModalOpen] = useState(false);

  const handleOpenModal = () => {
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
  };

  const handleSaveSacrament = (newSacrament: Omit<SacramentRecord, 'id'>) => {
    const record: SacramentRecord = {
      id: String(sacraments.length + 1),
      ...newSacrament,
    };
    setSacraments([record, ...sacraments]);
    setModalOpen(false);
  };

  const actions: HeaderAction[] = [
    {
      label: 'Record Sacrament',
      icon: <ChurchIcon />,
      onClick: handleOpenModal,
    },
  ];

  const kpis = [
    { title: 'Baptisms', value: '142', trend: '+12%', subtext: 'this year', icon: <WaterDropIcon />, color: 'primary' },
    { title: 'Communion', value: '88', trend: '+5%', subtext: 'last month', icon: <RestaurantIcon />, color: 'success' },
    { title: 'Marriage', value: '18', trend: '+2', subtext: 'scheduled', icon: <FavoriteIcon />, color: 'warning' },
    { title: 'Funeral', value: '6', trend: 'Stable', subtext: 'this year', icon: <ChurchIcon />, color: 'error' },
  ];

  return (
    <>
      <ModulePageTemplate<SacramentRecord>
        title="Sacrament Registry"
        subtitle="Official registry of holy sacraments: Baptisms, First Communions, Confirmations, and Marriages."
        searchPlaceholder="Search candidate or certificate number..."
        columns={columns}
        initialData={sacraments}
        actions={actions}
        kpis={kpis}
        emptyStateTitle="Sacrament registry empty"
        emptyStateDescription="Log baptismal covenants, confirmation affirmations, and wedding certificates."
      />
      <AddAddSacramentModalWrapper
        open={modalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveSacrament}
      />
    </>
  );
};

// Map wrapper name to AddSacramentModal
const AddAddSacramentModalWrapper = AddSacramentModal;

export default Sacraments;



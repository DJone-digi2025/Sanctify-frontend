import React, { useState } from 'react';
import { Chip } from '@mui/material';
import {
  AccountBalance as AssetIcon,
  AttachMoney as ValueIcon,
  Build as MaintenanceIcon,
  CheckCircle as ActiveIcon,
} from '@mui/icons-material';
import ModulePageTemplate from '../../../components/ModulePageTemplate';
import type { ColumnConfig, HeaderAction } from '../../../components/ModulePageTemplate';

import AddAssetModal from '../modals/AddAssetModal';

interface AssetRecord {
  id: string;
  assetName: string;
  serialNo: string;
  category: string;
  condition: 'Excellent' | 'Good' | 'Fair' | 'Requires Repair';
  location: string;
  status: 'In Use' | 'Storage' | 'Checked Out';
}

const columns: ColumnConfig<AssetRecord>[] = [
  { id: 'assetName', label: 'Asset Name', minWidth: 180 },
  { id: 'serialNo', label: 'Serial / Model No.', minWidth: 140 },
  { id: 'category', label: 'Category', minWidth: 120 },
  {
    id: 'condition',
    label: 'Condition',
    minWidth: 140,
    render: (row) => {
      const colorMap = {
        Excellent: 'success' as const,
        Good: 'primary' as const,
        Fair: 'warning' as const,
        'Requires Repair': 'error' as const,
      };
      return <Chip label={row.condition} size="small" color={colorMap[row.condition]} variant="outlined" />;
    },
  },
  { id: 'location', label: 'Assigned Location', minWidth: 140 },
  {
    id: 'status',
    label: 'Status',
    minWidth: 120,
    render: (row) => {
      const colorMap = {
        'In Use': 'success' as const,
        Storage: 'default' as const,
        'Checked Out': 'info' as const,
      };
      return <Chip label={row.status} size="small" color={colorMap[row.status]} variant="filled" />;
    },
  },
];

const initialAssets: AssetRecord[] = [
  { id: '1', assetName: 'Digital Sound Mixer Pro 32', serialNo: 'M-32-88291', category: 'Audio/Visual', condition: 'Excellent', location: 'Sanctuary Sound Booth', status: 'In Use' },
  { id: '2', assetName: 'Epson High-Def Projector', serialNo: 'EP-500X-A', category: 'Electronics', condition: 'Good', location: 'Youth Fellowship Room', status: 'Checked Out' },
  { id: '3', assetName: 'Folding Chair Trolley (50 chairs)', serialNo: 'CH-CART-04', category: 'Furniture', condition: 'Fair', location: 'Main Storage Hall', status: 'Storage' },
  { id: '4', assetName: 'Kitchen Industrial Range Cooker', serialNo: 'RNG-KIT-991', category: 'Appliances', condition: 'Requires Repair', location: 'Fellowship Hall Kitchen', status: 'In Use' },
];

export const Assets: React.FC = () => {
  const [assets, setAssets] = useState<AssetRecord[]>(initialAssets);
  const [assetOpen, setAssetOpen] = useState(false);

  const handleSaveAsset = (data: any) => {
    const newAsset: AssetRecord = {
      id: String(assets.length + 1),
      ...data,
    };
    setAssets([newAsset, ...assets]);
    setAssetOpen(false);
    console.log('Asset registered:', data);
  };

  const actions: HeaderAction[] = [
    {
      label: 'Add Asset',
      icon: <AssetIcon />,
      onClick: () => setAssetOpen(true),
    },
  ];

  const kpis = [
    { title: 'Assets', value: '342', trend: '+15 new', subtext: 'registered', icon: <AssetIcon />, color: 'primary' },
    { title: 'Asset Value', value: '$124,500', trend: '+8.4%', subtext: 'estimated value', icon: <ValueIcon />, color: 'success' },
    { title: 'Maintenance', value: '8', trend: '-2 resolved', subtext: 'pending service', icon: <MaintenanceIcon />, color: 'error' },
    { title: 'Active', value: '284', trend: '83%', subtext: 'utilization rate', icon: <ActiveIcon />, color: 'info' },
  ];

  return (
    <>
      <ModulePageTemplate<AssetRecord>
        title="Asset Inventory Management"
        subtitle="Track physical church properties, sound gear, computers, and vehicle assets."
        searchPlaceholder="Search assets by name or serial..."
        columns={columns}
        initialData={assets}
        actions={actions}
        kpis={kpis}
        emptyStateTitle="No assets registered"
        emptyStateDescription="Log sound consoles, projectors, tables, chairs, and vehicles to manage church capital items."
      />

      <AddAssetModal
        open={assetOpen}
        onClose={() => setAssetOpen(false)}
        onSave={handleSaveAsset}
      />
    </>
  );
};

export default Assets;



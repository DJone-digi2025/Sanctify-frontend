import React, { useState } from 'react';
import { Chip, Typography } from '@mui/material';
import {
  AttachMoney as IncomeIcon,
  MoneyOff as ExpenseIcon,
  AccountBalanceWallet as BalanceIcon,
  Receipt as TransactionIcon,
} from '@mui/icons-material';
import ModulePageTemplate from '../../../components/ModulePageTemplate';
import type { ColumnConfig, HeaderAction } from '../../../components/ModulePageTemplate';

import AddFinanceEntryModal from '../modals/AddFinanceEntryModal';

interface FinanceRecord {
  id: string;
  date: string;
  description: string;
  type: 'Income' | 'Expense';
  category: string;
  amount: number;
  reference: string;
}

const columns: ColumnConfig<FinanceRecord>[] = [
  { id: 'date', label: 'Transaction Date', minWidth: 120 },
  { id: 'description', label: 'Description', minWidth: 200 },
  {
    id: 'type',
    label: 'Type',
    minWidth: 100,
    render: (row) => (
      <Chip
        label={row.type}
        size="small"
        color={row.type === 'Income' ? 'success' : 'error'}
        variant="filled"
      />
    ),
  },
  { id: 'category', label: 'Category', minWidth: 120 },
  {
    id: 'amount',
    label: 'Amount',
    minWidth: 120,
    align: 'right',
    render: (row) => {
      const isIncome = row.type === 'Income';
      return (
        <Typography
          variant="body2"
          color={isIncome ? 'success.main' : 'error.main'}
          sx={{ fontWeight: 600 }}
        >
          {isIncome ? '+' : '-'}${row.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
        </Typography>
      );
    },
  },
  { id: 'reference', label: 'Reference / Invoice', minWidth: 140 },
];

const initialTransactions: FinanceRecord[] = [
  { id: '1', date: '2026-06-21', description: 'Sunday Tithes & General Offerings', type: 'Income', category: 'Offerings', amount: 5420.0, reference: 'DEP-260621' },
  { id: '2', date: '2026-06-22', description: 'Electric & Power Bill - Church Campus', type: 'Expense', category: 'Utilities', amount: 845.2, reference: 'INV-PWR-998' },
  { id: '3', date: '2026-06-18', description: 'Donation from Grace Foundation', type: 'Income', category: 'Donation', amount: 15000.0, reference: 'DEP-260618' },
  { id: '4', date: '2026-06-19', description: 'Sunday School Curriculum Printing', type: 'Expense', category: 'Education', amount: 230.0, reference: 'INV-PRNT-22' },
  { id: '5', date: '2026-06-15', description: 'Summer Youth Camp Ticket Sales', type: 'Income', category: 'Events', amount: 2400.0, reference: 'DEP-CAMP-26' },
];

export const Finance: React.FC = () => {
  const [transactions, setTransactions] = useState<FinanceRecord[]>(initialTransactions);
  const [financeOpen, setFinanceOpen] = useState(false);

  const handleSaveFinance = (data: any) => {
    const newTransaction: FinanceRecord = {
      id: String(transactions.length + 1),
      ...data,
    };
    setTransactions([newTransaction, ...transactions]);
    setFinanceOpen(false);
    console.log('Finance entry logged:', data);
  };

  const actions: HeaderAction[] = [
    {
      label: 'Record Transaction',
      icon: <IncomeIcon />,
      onClick: () => setFinanceOpen(true),
    },
  ];

  const kpis = [
    { title: 'Income', value: '$22,820', trend: '+12.5%', subtext: 'tithing & events', icon: <IncomeIcon />, color: 'success' },
    { title: 'Expense', value: '$1,075', trend: '-4.2%', subtext: 'campus bills & resource costs', icon: <ExpenseIcon />, color: 'error' },
    { title: 'Balance', value: '$21,745', trend: 'Healthy', subtext: 'net liquidity', icon: <BalanceIcon />, color: 'primary' },
    { title: 'Transactions', value: '143', trend: '+18 today', subtext: 'reconciled count', icon: <TransactionIcon />, color: 'info' },
  ];

  return (
    <>
      <ModulePageTemplate<FinanceRecord>
        title="Financial Administration"
        subtitle="Monitor church operational cash flow, log tithing contributions, and reconcile expenditure transactions."
        searchPlaceholder="Search transactions..."
        columns={columns}
        initialData={transactions}
        actions={actions}
        kpis={kpis}
        emptyStateTitle="No transactions recorded"
        emptyStateDescription="Manage church funds. Record tithes, charitable donations, or facilities costs."
      />

      <AddFinanceEntryModal
        open={financeOpen}
        onClose={() => setFinanceOpen(false)}
        onSave={handleSaveFinance}
      />
    </>
  );
};

export default Finance;



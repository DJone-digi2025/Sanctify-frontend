import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  TextField,
  InputAdornment,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  TablePagination,
  IconButton,
  Tooltip,
  Grid,
  Avatar,
  Chip,
} from '@mui/material';
import {
  Search as SearchIcon,
  Refresh as RefreshIcon,
  Delete as DeleteIcon,
  Edit as EditIcon,
  Inbox as InboxIcon,
  TrendingUp as TrendingUpIcon,
} from '@mui/icons-material';
import PageHeader from './PageHeader';

export interface ColumnConfig<T> {
  id: keyof T | string;
  label: string;
  minWidth?: number;
  align?: 'right' | 'left' | 'center';
  render?: (row: T) => React.ReactNode;
}

export interface HeaderAction {
  label: string;
  onClick: () => void;
  variant?: 'contained' | 'outlined';
  color?: 'primary' | 'secondary' | 'success' | 'error';
  icon?: React.ReactNode;
}

export interface KpiCardConfig {
  title: string;
  value: string;
  trend?: string;
  subtext?: string;
  icon: React.ReactNode;
  color?: string; // Base theme color for gradient
}

interface ModulePageTemplateProps<T> {
  title: string;
  subtitle: string;
  searchPlaceholder?: string;
  columns: ColumnConfig<T>[];
  initialData: T[];
  actions?: HeaderAction[];
  kpis?: KpiCardConfig[]; // Support for 4 KPI cards above the table
  emptyStateTitle?: string;
  emptyStateDescription?: string;
}

export function ModulePageTemplate<T extends { id: string | number }>({
  title,
  subtitle,
  searchPlaceholder = 'Search records...',
  columns,
  initialData,
  actions = [],
  kpis = [],
  emptyStateTitle = 'No data available',
  emptyStateDescription = 'Get started by creating a new entry.',
}: ModulePageTemplateProps<T>) {
  const [data, setData] = useState<T[]>(initialData);
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  useEffect(() => {
    setData(initialData);
  }, [initialData]);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const query = event.target.value;
    setSearchQuery(query);
    setPage(0);

    if (!query) {
      setData(initialData);
      return;
    }

    const filtered = initialData.filter((row) =>
      Object.values(row).some(
        (val) => val && val.toString().toLowerCase().includes(query.toLowerCase())
      )
    );
    setData(filtered);
  };

  const handleChangePage = (_event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const handleClearAll = () => {
    setData([]);
  };

  const handleReset = () => {
    setData(initialData);
    setSearchQuery('');
  };

  const visibleData = data.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  const getGradient = (color?: string) => {
    if (color === 'success') return 'linear-gradient(135deg, #34d399 0%, #10b981 100%)';
    if (color === 'warning') return 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)';
    if (color === 'error') return 'linear-gradient(135deg, #f87171 0%, #ef4444 100%)';
    if (color === 'info') return 'linear-gradient(135deg, #38bdf8 0%, #0284c7 100%)';
    return 'linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%)'; // default primary
  };

  return (
    <Box sx={{ width: '100%' }}>
      {/* Header Section */}
      <PageHeader title={title} subtitle={subtitle} />

      {/* KPI Cards Section */}
      {kpis.length > 0 && (
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {kpis.map((kpi, idx) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={idx}>
              <Card sx={{ height: '100%' }}>
                <CardContent sx={{ p: 2.5 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
                    <Box>
                      <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        {kpi.title}
                      </Typography>
                      <Typography variant="h4" color="text.primary" sx={{ fontWeight: 800, mt: 0.5, letterSpacing: '-0.02em' }}>
                        {kpi.value}
                      </Typography>
                    </Box>
                    <Avatar
                      sx={{
                        background: getGradient(kpi.color),
                        color: 'white',
                        width: 36,
                        height: 36,
                        borderRadius: '8px',
                        boxShadow: '0 4px 10px rgba(59, 130, 246, 0.15)',
                      }}
                    >
                      {kpi.icon}
                    </Avatar>
                  </Box>
                  
                  {/* Trend Indicator */}
                  {(kpi.trend || kpi.subtext) && (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, flexWrap: 'wrap' }}>
                      {kpi.trend && (
                        <Chip
                          icon={<TrendingUpIcon sx={{ fontSize: '0.8rem !important' }} />}
                          label={kpi.trend}
                          size="small"
                          sx={{
                            height: 18,
                            fontSize: '0.675rem',
                            fontWeight: 700,
                            bgcolor: '#f0fdf4',
                            color: '#15803d',
                            borderColor: '#bbf7d0',
                            '& .MuiChip-icon': { color: '#15803d' },
                          }}
                          variant="outlined"
                        />
                      )}
                      {kpi.subtext && (
                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>
                          {kpi.subtext}
                        </Typography>
                      )}
                    </Box>
                  )}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* Action Bar (Search, Actions) */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', lg: 'row' },
          gap: 2,
          justifyContent: 'space-between',
          alignItems: { xs: 'stretch', lg: 'center' },
          mb: 3,
        }}
      >
        {/* Search Input */}
        <TextField
          size="small"
          placeholder={searchPlaceholder}
          value={searchQuery}
          onChange={handleSearchChange}
          sx={{
            maxWidth: { xs: '100%', lg: 320 },
            width: '100%',
            '& .MuiOutlinedInput-root': {
              borderRadius: '8px',
              backgroundColor: 'rgba(255,255,255,0.7)',
              border: '1px solid rgba(255,255,255,0.3)',
              '&:hover': {
                borderColor: 'primary.light',
              },
            },
          }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="action" fontSize="small" />
                </InputAdornment>
              ),
            },
          }}
        />

        {/* Buttons */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: { xs: 'flex-start', lg: 'flex-end' } }}>
          <Tooltip title="Reset Mock Data">
            <IconButton onClick={handleReset} sx={{ border: '1px solid rgba(255,255,255,0.35)', borderRadius: '8px', bgcolor: 'rgba(255,255,255,0.75)' }}>
              <RefreshIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          
          <Tooltip title="Clear data to view empty state">
            <Button
              variant="outlined"
              color="error"
              size="medium"
              onClick={handleClearAll}
              disabled={data.length === 0}
              sx={{ border: '1px solid rgba(255,255,255,0.35)', borderRadius: '8px', bgcolor: 'rgba(255,255,255,0.75)', color: 'error.main' }}
            >
              Simulate Empty
            </Button>
          </Tooltip>

          {/* Action List */}
          {actions.map((action, index) => (
            <Button
              key={index}
              variant={action.variant || 'contained'}
              color={action.color || 'primary'}
              startIcon={action.icon}
              onClick={action.onClick}
              sx={{ borderRadius: '8px', fontWeight: 600 }}
            >
              {action.label}
            </Button>
          ))}
        </Box>
      </Box>

      {/* Main Content Area */}
      <Card>
        <CardContent sx={{ p: 0, '&:last-child': { pb: 0 } }}>
          {data.length === 0 ? (
            /* Empty State Placeholder */
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                py: 10,
                px: 3,
                textAlign: 'center',
              }}
            >
              <InboxIcon sx={{ fontSize: 48, color: 'text.disabled', mb: 2 }} />
              <Typography variant="h6" color="text.primary" gutterBottom sx={{ fontWeight: 700 }}>
                {emptyStateTitle}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 400, mb: 3 }}>
                {emptyStateDescription}
              </Typography>
              {actions.length > 0 && (
                <Button
                  variant="contained"
                  color="primary"
                  startIcon={actions[0].icon}
                  onClick={actions[0].onClick}
                  sx={{ borderRadius: '8px' }}
                >
                  {actions[0].label}
                </Button>
              )}
            </Box>
          ) : (
            /* Data Table Placeholder */
            <Box>
              <TableContainer sx={{ maxHeight: 440 }}>
                <Table stickyHeader aria-label="sticky table">
                  <TableHead>
                    <TableRow>
                      {columns.map((column) => (
                        <TableCell
                          key={column.id as string}
                          align={column.align || 'left'}
                          style={{ minWidth: column.minWidth }}
                          sx={{
                            fontWeight: 600,
                            color: 'text.secondary',
                            bgcolor: 'background.default',
                            py: 1.5,
                          }}
                        >
                          {column.label}
                        </TableCell>
                      ))}
                      <TableCell
                        align="right"
                        sx={{
                          fontWeight: 600,
                          color: 'text.secondary',
                          bgcolor: 'background.default',
                          py: 1.5,
                        }}
                      >
                        Actions
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {visibleData.map((row) => (
                      <TableRow hover role="checkbox" tabIndex={-1} key={row.id}>
                        {columns.map((column) => {
                          const value = row[column.id as keyof T];
                          return (
                            <TableCell key={column.id as string} align={column.align || 'left'} sx={{ py: 1.5 }}>
                              {column.render ? (
                                column.render(row)
                              ) : (
                                <Typography variant="body2" color="text.primary" sx={{ fontWeight: 500 }}>
                                  {value !== undefined && value !== null ? String(value) : '-'}
                                </Typography>
                              )}
                            </TableCell>
                          );
                        })}
                        <TableCell align="right" sx={{ py: 1 }}>
                          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 0.5 }}>
                            <Tooltip title="Edit placeholder">
                              <IconButton size="small" color="primary">
                                <EditIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Delete placeholder">
                              <IconButton size="small" color="error">
                                <DeleteIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                          </Box>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
              <TablePagination
                rowsPerPageOptions={[5, 10, 25]}
                component="div"
                count={data.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
                sx={{ borderTop: '1px solid', borderColor: 'divider' }}
              />
            </Box>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}

export default ModulePageTemplate;

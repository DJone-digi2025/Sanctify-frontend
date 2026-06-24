import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
  IconButton,
  Box,
  CircularProgress,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

interface BaseModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (e: React.FormEvent) => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  maxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  saveLabel?: string;
  cancelLabel?: string;
  loading?: boolean;
}

export const BaseModal: React.FC<BaseModalProps> = ({
  open,
  onClose,
  onSave,
  title,
  description,
  children,
  maxWidth = 'sm',
  saveLabel = 'Save changes',
  cancelLabel = 'Cancel',
  loading = false,
}) => {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('sm'));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(e);
  };

  return (
    <Dialog
      fullScreen={fullScreen}
      open={open}
      onClose={loading ? undefined : onClose}
      maxWidth={maxWidth}
      fullWidth
      aria-labelledby="base-modal-title"
      aria-describedby="base-modal-description"
      slotProps={{
        paper: {
          sx: {
            borderRadius: fullScreen ? 0 : 3,
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
            border: '1px solid',
            borderColor: 'divider',
          },
        },
      }}
    >
      {/* Header Section */}
      <DialogTitle
        id="base-modal-title"
        sx={{
          m: 0,
          p: 3,
          fontWeight: 700,
          fontSize: '1.25rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        {title}
        <IconButton
          aria-label="close"
          onClick={onClose}
          disabled={loading}
          sx={{
            color: 'text.secondary',
            '&:hover': {
              color: 'text.primary',
              bgcolor: 'action.hover',
            },
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      {/* Main Content Area */}
      <Box component="form" onSubmit={handleSubmit} noValidate sx={{ display: 'flex', flexDirection: 'column' }}>
        <DialogContent sx={{ px: 3, pb: 4, pt: 0 }}>
          {description && (
            <DialogContentText id="base-modal-description" variant="body2" sx={{ mb: 3, color: 'text.secondary' }}>
              {description}
            </DialogContentText>
          )}
          {children}
        </DialogContent>

        {/* Action Buttons */}
        <DialogActions
          sx={{
            px: 3,
            py: 2,
            borderTop: '1px solid',
            borderColor: 'divider',
            bgcolor: '#f8fafc',
            justifyContent: 'flex-end',
            gap: 1,
            borderBottomLeftRadius: fullScreen ? 0 : 12,
            borderBottomRightRadius: fullScreen ? 0 : 12,
          }}
        >
          <Button
            onClick={onClose}
            variant="outlined"
            disabled={loading}
            sx={{
              color: 'text.secondary',
              borderColor: '#cbd5e1',
              bgcolor: '#ffffff',
              '&:hover': {
                borderColor: '#94a3b8',
                bgcolor: '#f8fafc',
              },
            }}
          >
            {cancelLabel}
          </Button>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={loading}
            sx={{
              minWidth: 100,
              boxShadow: 'none',
              '&:hover': {
                boxShadow: 'none',
              },
            }}
          >
            {loading ? <CircularProgress size={20} color="inherit" /> : saveLabel}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};

export default BaseModal;

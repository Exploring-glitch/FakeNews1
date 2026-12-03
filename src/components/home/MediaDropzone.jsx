import { useRef, useState } from 'react';
import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined';
import InsertDriveFileOutlinedIcon from '@mui/icons-material/InsertDriveFileOutlined';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';

function formatFileSize(bytes = 0) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function MediaDropzone({
  accept,
  icon,
  title,
  hint,
  value,
  onChange,
}) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  const browse = () => inputRef.current?.click();

  const handleFile = (file) => {
    if (file) onChange(file);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setDragging(false);
    handleFile(event.dataTransfer.files?.[0]);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      browse();
    }
  };

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        hidden
        onChange={(event) => {
          handleFile(event.target.files?.[0]);
          event.target.value = '';
        }}
      />

      {value ? (
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
            p: 2,
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: 2,
          }}
        >
          <Box
            sx={{
              display: 'grid',
              placeItems: 'center',
              width: 40,
              height: 40,
              flexShrink: 0,
              borderRadius: 2,
              backgroundColor: 'action.hover',
              color: 'text.secondary',
            }}
          >
            <InsertDriveFileOutlinedIcon fontSize="small" />
          </Box>

          <Box sx={{ minWidth: 0, flexGrow: 1 }}>
            <Typography
              noWrap
              sx={{ fontSize: '0.875rem', fontWeight: 500, color: 'text.primary' }}
            >
              {value.name}
            </Typography>
            <Typography sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>
              {formatFileSize(value.size)} · {value.type || 'unknown type'}
            </Typography>
          </Box>

          <Button size="small" onClick={browse} sx={{ flexShrink: 0 }}>
            Replace
          </Button>
          <IconButton
            size="small"
            aria-label="Remove uploaded file"
            onClick={() => onChange(null)}
            sx={{ color: 'text.secondary' }}
          >
            <CloseOutlinedIcon fontSize="small" />
          </IconButton>
        </Box>
      ) : (
        <Box
          role="button"
          tabIndex={0}
          aria-label={title}
          onClick={browse}
          onKeyDown={handleKeyDown}
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 1,
            px: 2.5,
            py: 4,
            textAlign: 'center',
            border: '1px dashed',
            borderColor: dragging ? 'primary.main' : 'divider',
            borderRadius: 2,
            backgroundColor: dragging ? 'action.hover' : 'transparent',
            cursor: 'pointer',
            transition:
              'border-color 160ms ease, background-color 160ms ease',
            '&:hover': { borderColor: 'primary.main' },
            '&:focus-visible': {
              outline: '2px solid',
              outlineColor: 'action.focus',
              outlineOffset: 2,
            },
          }}
        >
          <Box
            sx={{
              display: 'grid',
              placeItems: 'center',
              width: 44,
              height: 44,
              mb: 0.5,
              borderRadius: '50%',
              backgroundColor: 'action.hover',
              color: 'primary.main',
            }}
          >
            {icon}
          </Box>
          <Typography
            sx={{ fontSize: '0.875rem', fontWeight: 500, color: 'text.primary' }}
          >
            {title}
          </Typography>
          <Typography sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>
            {hint}
          </Typography>
          <Typography
            sx={{
              mt: 1,
              fontSize: '0.75rem',
              fontWeight: 500,
              color: 'primary.main',
            }}
          >
            Click to browse
          </Typography>
        </Box>
      )}
    </>
  );
}

import { useState } from 'react';
import AudiotrackOutlinedIcon from '@mui/icons-material/AudiotrackOutlined';
import ImageOutlinedIcon from '@mui/icons-material/ImageOutlined';
import LinkOutlinedIcon from '@mui/icons-material/LinkOutlined';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import TextFieldsOutlinedIcon from '@mui/icons-material/TextFieldsOutlined';
import VideocamOutlinedIcon from '@mui/icons-material/VideocamOutlined';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import InputAdornment from '@mui/material/InputAdornment';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { MediaDropzone } from './MediaDropzone';

const MAX_TEXT_LENGTH = 5000;

const BUTTON_COLOR = '#AE7454';
const BUTTON_HOVER_COLOR = '#BC8262';

const INPUT_MODES = [
  {
    value: 'text',
    label: 'Text',
    icon: <TextFieldsOutlinedIcon fontSize="small" />,
  },
  {
    value: 'link',
    label: 'Link',
    icon: <LinkOutlinedIcon fontSize="small" />,
  },
  {
    value: 'image',
    label: 'Image',
    icon: <ImageOutlinedIcon fontSize="small" />,
  },
  {
    value: 'video',
    label: 'Video',
    icon: <VideocamOutlinedIcon fontSize="small" />,
  },
  {
    value: 'audio',
    label: 'Audio',
    icon: <AudiotrackOutlinedIcon fontSize="small" />,
  },
];

const MEDIA_CONFIG = {
  image: {
    accept: 'image/*',
    icon: <ImageOutlinedIcon />,
    title: 'Drop a screenshot here',
    hint: 'PNG, JPG or WebP · a screenshot of a post works too',
  },
  video: {
    accept: 'video/*',
    icon: <VideocamOutlinedIcon />,
    title: 'Drop a news video here',
    hint: 'MP4, WebM or MOV',
  },
  audio: {
    accept: 'audio/*',
    icon: <AudiotrackOutlinedIcon />,
    title: 'Drop an audio clip here',
    hint: 'MP3, WAV or M4A',
  },
};

const STATUS_MESSAGES = {
  idle: 'Nothing leaves your browser. Your content is not stored.',
  preview: 'This is a UI preview — analysis is not connected yet.',
  missing: 'Add some text, a link, or a file to check first.',
};

export function AnalyzerPanel() {
  const [mode, setMode] = useState('text');
  const [text, setText] = useState('');
  const [link, setLink] = useState('');
  const [files, setFiles] = useState({ image: null, video: null, audio: null });
  const [status, setStatus] = useState('idle');

  const isMedia = mode === 'image' || mode === 'video' || mode === 'audio';
  const canAnalyze =
    mode === 'text'
      ? text.trim().length > 0
      : mode === 'link'
        ? link.trim().length > 0
        : Boolean(files[mode]);

  const handleModeChange = (_, nextMode) => {
    setMode(nextMode);
    setStatus('idle');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setStatus(canAnalyze ? 'preview' : 'missing');
  };

  const renderInput = () => {
    if (mode === 'text') {
      return (
        <TextField
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            setStatus('idle');
          }}
          placeholder="Paste an article, headline or forwarded message…"
          multiline
          minRows={7}
          maxRows={10}
          fullWidth
          helperText={`${text.length.toLocaleString()} / ${MAX_TEXT_LENGTH.toLocaleString()} characters`}
          slotProps={{
            htmlInput: {
              maxLength: MAX_TEXT_LENGTH,
              'aria-label': 'Text to verify',
            },
            formHelperText: {
              sx: { mx: 0, fontSize: '0.75rem', color: 'text.secondary' },
            },
          }}
        />
      );
    }

    if (mode === 'link') {
      return (
        <TextField
          value={link}
          onChange={(event) => {
            setLink(event.target.value);
            setStatus('idle');
          }}
          onKeyDown={(event) => {
            if (event.key === 'Enter') handleSubmit(event);
          }}
          type="url"
          fullWidth
          placeholder="https://example.com/article"
          helperText="Paste the full address, including https://"
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <LinkOutlinedIcon fontSize="small" sx={{ color: 'text.secondary' }} />
                </InputAdornment>
              ),
            },
            htmlInput: { 'aria-label': 'Link to verify' },
            formHelperText: {
              sx: { mx: 0, fontSize: '0.75rem', color: 'text.secondary' },
            },
          }}
        />
      );
    }

    const config = MEDIA_CONFIG[mode];

    return (
      <MediaDropzone
        accept={config.accept}
        icon={config.icon}
        title={config.title}
        hint={config.hint}
        value={files[mode]}
        onChange={(file) => {
          setFiles((current) => ({ ...current, [mode]: file }));
          setStatus('idle');
        }}
      />
    );
  };

  return (
    <Box
      component="section"
      aria-labelledby="analyzer-heading"
      sx={{
        p: { xs: 2.5, sm: 3 },
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 2,
        backgroundColor: 'background.paper',
        boxShadow: '0 1px 2px rgba(0, 0, 0, 0.03)',
      }}
    >
      <Box sx={{ mb: 2.5 }}>
        <Typography
          component="h2"
          id="analyzer-heading"
          sx={{
            fontSize: '1.25rem',
            fontWeight: 500,
            letterSpacing: '-0.01em',
            color: 'text.primary',
          }}
        >
          Verify suspicious content
        </Typography>
        <Typography
          sx={{ mt: 0.5, fontSize: '0.875rem', color: 'text.secondary' }}
        >
          Choose what you want to check — text, a link, or media.
        </Typography>
      </Box>

      <Tabs
        value={mode}
        onChange={handleModeChange}
        variant="fullWidth"
        aria-label="Content type"
        sx={{
          minHeight: 60,
          mb: 2.5,
          borderBottom: '1px solid',
          borderColor: 'divider',
          '& .MuiTabs-indicator': {
            height: 2,
            borderRadius: 1,
            backgroundColor: 'primary.main',
          },
          '& .MuiTab-root': {
            minHeight: 60,
            minWidth: 0,
            px: 0.5,
            gap: 0.5,
            fontSize: { xs: '0.6875rem', sm: '0.75rem' },
            fontWeight: 500,
            textTransform: 'none',
            color: 'text.secondary',
          },
          '& .MuiTab-root.Mui-selected': {
            color: 'text.primary',
          },
          '& .MuiTab-icon': {
            mb: 0.25,
          },
        }}
      >
        {INPUT_MODES.map((input) => (
          <Tab
            key={input.value}
            value={input.value}
            label={input.label}
            icon={input.icon}
            iconPosition="top"
            id={`input-tab-${input.value}`}
            aria-controls="analyzer-input-panel"
          />
        ))}
      </Tabs>

      <Box
        component="form"
        onSubmit={handleSubmit}
        role="tabpanel"
        id="analyzer-input-panel"
        aria-labelledby={`input-tab-${mode}`}
      >
        <Box sx={{ minHeight: 208, display: 'flex', flexDirection: 'column' }}>
          {renderInput()}
        </Box>

        <Button
          type="submit"
          variant="contained"
          fullWidth
          startIcon={<SearchOutlinedIcon />}
          sx={{
            mt: 2.5,
            height: 44,
            fontWeight: 500,
            backgroundColor: BUTTON_COLOR,
            color: '#1B1A17',
            '&:hover': { backgroundColor: BUTTON_HOVER_COLOR },
          }}
        >
          {isMedia ? 'Analyze media' : mode === 'link' ? 'Check link' : 'Analyze text'}
        </Button>

        <Typography
          role="status"
          aria-live="polite"
          sx={{
            mt: 1.5,
            minHeight: '1.2em',
            textAlign: 'center',
            fontSize: '0.75rem',
            color:
              status === 'preview'
                ? 'primary.main'
                : status === 'missing'
                  ? 'error.main'
                  : 'text.secondary',
          }}
        >
          {STATUS_MESSAGES[status]}
        </Typography>
      </Box>
    </Box>
  );
}

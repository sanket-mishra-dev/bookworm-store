import { useState, useCallback } from 'react';
import InputBase from '@mui/material/InputBase';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';
import { debounce } from '@/utils';

interface SearchBarProps {
  value?: string;
  placeholder?: string;
  onSearch: (value: string) => void;
  fullWidth?: boolean;
}

export default function SearchBar({
  value = '',
  placeholder = 'Search you want to read here',
  onSearch,
  fullWidth = false,
}: SearchBarProps) {
  const [localValue, setLocalValue] = useState(value);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const debouncedSearch = useCallback(debounce((v: unknown) => onSearch(v as string), 350), [onSearch]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalValue(e.target.value);
    debouncedSearch(e.target.value);
  };

  const handleClear = () => {
    setLocalValue('');
    onSearch('');
  };

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        bgcolor: 'background.paper',
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 1,
        px: 1.5,
        height: 36,
        width: fullWidth ? '100%' : 280,
        '&:focus-within': {
          borderColor: 'primary.main',
        },
      }}
    >
      <SearchIcon sx={{ fontSize: 18, color: 'text.disabled', mr: 1, flexShrink: 0 }} />
      <InputBase
        value={localValue}
        onChange={handleChange}
        placeholder={placeholder}
        fullWidth
        inputProps={{ 'aria-label': 'search books' }}
        sx={{
          flex: 1,
          fontSize: '0.875rem',
          color: 'text.primary',
          '& input::placeholder': { color: 'text.disabled' },
        }}
      />
      {localValue && (
        <IconButton
          size="small"
          onClick={handleClear}
          sx={{ p: 0.25, color: 'text.disabled' }}
          aria-label="clear search"
        >
          <CloseIcon sx={{ fontSize: 14 }} />
        </IconButton>
      )}
    </Box>
  );
}

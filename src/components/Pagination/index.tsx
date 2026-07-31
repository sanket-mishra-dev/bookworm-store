import MuiPagination from '@mui/material/Pagination';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

interface PaginationProps {
  page: number;
  totalPages: number;
  total?: number;
  pageSize?: number;
  onChange: (page: number) => void;
}

export default function Pagination({
  page,
  totalPages,
  total,
  pageSize,
  onChange,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const from = total && pageSize ? (page - 1) * pageSize + 1 : undefined;
  const to = total && pageSize ? Math.min(page * pageSize, total) : undefined;

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 1,
        py: 2,
      }}
    >
      {total !== undefined && from !== undefined && to !== undefined && (
        <Typography variant="caption" color="text.secondary">
          Showing {from}–{to} of {total} results
        </Typography>
      )}
      <MuiPagination
        count={totalPages}
        page={page}
        onChange={(_, p) => onChange(p)}
        color="primary"
        shape="rounded"
        size="small"
        sx={{
          '& .MuiPaginationItem-root': {
            color: 'text.secondary',
            '&.Mui-selected': {
              bgcolor: 'primary.main',
              color: '#fff',
            },
          },
        }}
      />
    </Box>
  );
}

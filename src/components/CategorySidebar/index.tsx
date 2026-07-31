import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Box from '@mui/material/Box';
import type { Category } from '@/types';
import { palette } from '@/theme/tokens';

interface CategorySidebarProps {
  categories: Category[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
}

export default function CategorySidebar({
  categories,
  selectedId,
  onSelect,
}: CategorySidebarProps) {
  return (
    <Box
      component="nav"
      aria-label="Book categories"
      sx={{
        width: 180,
        flexShrink: 0,
        bgcolor: 'background.default',
        borderRight: '1px solid',
        borderColor: 'divider',
        minHeight: '100%',
        pt: 1,
      }}
    >
      <Typography
        variant="overline"
        sx={{ px: 2, color: 'text.disabled', letterSpacing: 1, display: 'block' }}
      >
        Categories
      </Typography>
      <Divider sx={{ my: 0.5 }} />
      <List dense disablePadding>
        {categories.map((cat) => {
          const isActive = selectedId === cat.id || (selectedId === null && cat.id === 'all');
          return (
            <ListItemButton
              key={cat.id}
              selected={isActive}
              onClick={() => onSelect(cat.id === 'all' ? null : cat.id)}
              sx={{
                py: 0.5,
                px: 2,
                borderRadius: 0,
                '&.Mui-selected': {
                  bgcolor: 'transparent',
                  borderLeft: `2px solid ${palette.sidebarActive}`,
                },
                '&:hover': { bgcolor: 'action.hover' },
                borderLeft: '2px solid transparent',
              }}
            >
              <ListItemText
                primary={
                  <Typography
                    variant="body2"
                    sx={{
                      color: isActive ? palette.sidebarActiveText : palette.sidebarText,
                      fontWeight: isActive ? 600 : 400,
                      fontSize: '0.8125rem',
                    }}
                  >
                    {cat.name}
                  </Typography>
                }
              />
            </ListItemButton>
          );
        })}
      </List>
    </Box>
  );
}

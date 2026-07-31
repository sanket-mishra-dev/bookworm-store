import MuiBreadcrumbs from '@mui/material/Breadcrumbs';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import { useNavigate } from 'react-router-dom';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  const navigate = useNavigate();

  return (
    <MuiBreadcrumbs
      separator={<NavigateNextIcon sx={{ fontSize: 14, color: 'text.disabled' }} />}
      aria-label="breadcrumb"
      sx={{ mb: 2 }}
    >
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        if (isLast || !item.href) {
          return (
            <Typography key={idx} variant="caption" color={isLast ? 'text.secondary' : 'primary.main'}>
              {item.label}
            </Typography>
          );
        }
        return (
          <Link
            key={idx}
            component="button"
            variant="caption"
            onClick={() => navigate(item.href!)}
            sx={{ color: 'primary.main', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
          >
            {item.label}
          </Link>
        );
      })}
    </MuiBreadcrumbs>
  );
}

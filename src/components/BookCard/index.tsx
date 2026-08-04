import { memo } from 'react';
import { useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';

import type { Book } from '@/types';
import PriceTag from '@/components/PriceTag';
import DeliveryBadge from '@/components/DeliveryBadge';
import { buildRoute } from '@/routes/paths';

interface BookCardProps {
  book: Book;
  onAddToCart?: (book: Book) => void;
  variant?: 'grid' | 'list';
}

function BookCard({ book, onAddToCart, variant = 'grid' }: BookCardProps) {
  const navigate = useNavigate();

  const handleNavigate = () => navigate(buildRoute.bookDetail(book.id));

  if (variant === 'list') {
    return (
      <Card
        sx={{
          display: 'flex',
          gap: 2,
          p: 1.5,
          bgcolor: 'background.paper',
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 2,
          transition: 'border-color 200ms',
          '&:hover': { borderColor: 'primary.main' },
        }}
      >
        <Box
          component="img"
          src={book.coverImage}
          alt={book.title}
          onClick={handleNavigate}
          sx={{
            width: 64,
            height: 90,
            objectFit: 'cover',
            borderRadius: 1,
            flexShrink: 0,
            cursor: 'pointer',
          }}
          onError={(e) => {
            (e.target as HTMLImageElement).src = `https://placehold.co/64x90/1c2128/e6edf3?text=Book`;
          }}
        />
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography
            variant="body2"
            sx={{ fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', cursor: 'pointer', '&:hover': { color: 'primary.main' } }}
            onClick={handleNavigate}
          >
            {book.title}
          </Typography>
          <Typography variant="caption" sx={{ color: 'primary.main', cursor: 'pointer', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            by {book.author}
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
            {book.format}
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0, my: 0.5 }}>
            {book.categories.slice(0, 2).map((cat, i) => (
              <Typography key={cat} variant="caption" sx={{ color: 'primary.main', fontSize: '0.65rem' }}>
                {cat}{i < Math.min(1, book.categories.length - 1) ? ', ' : ''}
              </Typography>
            ))}
          </Box>
          <PriceTag price={book.price} originalPrice={book.originalPrice} size="small" />
          <DeliveryBadge deliveryDate={book.deliveryDate} />
        </Box>
      </Card>
    );
  }

  // Grid variant
  return (
    <Card
      sx={{
        display: 'flex',
        gap: 1.5,
        bgcolor: 'background.paper',
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 2,
        overflow: 'hidden',
        transition: 'all 200ms',
        '&:hover': {
          borderColor: 'primary.main',
          transform: 'translateY(-1px)',
          boxShadow: '0 4px 16px rgba(0,0,0,0.4)',
          '& .cart-reveal': { opacity: 1 },
        },
      }}
    >
      {/* Cover */}
      <CardActionArea
        onClick={handleNavigate}
        sx={{ width: 80, flexShrink: 0, p: 0 }}
      >
        <Box
          component="img"
          src={book.coverImage}
          alt={book.title}
          sx={{ width: 80, height: 116, objectFit: 'cover', display: 'block' }}
          onError={(e) => {
            (e.target as HTMLImageElement).src = `https://placehold.co/80x116/1c2128/e6edf3?text=Book`;
          }}
        />
      </CardActionArea>

      {/* Info */}
      <CardContent
        sx={{ flex: 1, p: 1.5, pb: '12px !important', display: 'flex', flexDirection: 'column', gap: 0.4, minWidth: 0 }}
      >
        <Typography
          variant="body2"
          sx={{ fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', cursor: 'pointer', '&:hover': { color: 'primary.main' } }}
          onClick={handleNavigate}
        >
          {book.title}
        </Typography>

        <Typography
          variant="caption"
          sx={{ color: 'primary.main', cursor: 'pointer', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
          onClick={handleNavigate}
        >
          by {book.author}
        </Typography>

        <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
          {book.format}
        </Typography>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0 }}>
          {book.categories.slice(0, 2).map((cat, i) => (
            <Typography
              key={cat}
              variant="caption"
              sx={{ color: 'primary.main', fontSize: '0.68rem' }}
            >
              {cat}{i < Math.min(1, book.categories.length - 1) ? ', ' : ''}
            </Typography>
          ))}
        </Box>

        <PriceTag price={book.price} originalPrice={book.originalPrice} size="small" />
        <DeliveryBadge deliveryDate={book.deliveryDate} />

        {/* Sale badge */}
        {book.isSale && (
          <Chip label="SALE" size="small" color="error" sx={{ width: 'fit-content', height: 16, fontSize: '0.6rem' }} />
        )}

        {/* Cart button */}
        {onAddToCart && (
          <Box className="cart-reveal" sx={{ mt: 'auto', opacity: 0, transition: 'opacity 200ms ease' }}>
            <IconButton
              size="small"
              onClick={(e) => { e.stopPropagation(); onAddToCart(book); }}
              aria-label={`Add ${book.title} to cart`}
              sx={{ bgcolor: 'primary.main', color: '#fff', borderRadius: 1, '&:hover': { bgcolor: 'primary.dark' }, width: 28, height: 28 }}
            >
              <ShoppingCartOutlinedIcon sx={{ fontSize: 14 }} />
            </IconButton>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}

export default memo(BookCard);

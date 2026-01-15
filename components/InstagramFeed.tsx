'use client';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import InstagramIcon from '@mui/icons-material/Instagram';
import Link from 'next/link';

// This component displays a grid of recent Instagram-style posts
// For now, it uses placeholder images from your photos folder
// Once you have an Instagram account, you can integrate the Instagram Basic Display API

const instagramPosts = [
  { id: 1, image: '/photos/IMG_7320.jpeg', alt: 'Volunteers preparing care packages' },
  { id: 2, image: '/photos/IMG_7643.jpeg', alt: 'Basket assembly event' },
  { id: 3, image: '/photos/IMG_7672.jpeg', alt: 'Team working together' },
  { id: 4, image: '/photos/IMG_7677.jpeg', alt: 'Care baskets ready for delivery' },
  { id: 5, image: '/photos/IMG_7675.jpeg', alt: 'Volunteer appreciation' },
  { id: 6, image: '/photos/IMG_7682.jpeg', alt: 'Community giving back' },
];

export default function InstagramFeed() {
  return (
    <Box>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: 'repeat(2, 1fr)',
            sm: 'repeat(3, 1fr)',
            md: 'repeat(6, 1fr)',
          },
          gap: 2,
          mb: 4,
        }}
      >
        {instagramPosts.map((post) => (
          <Box
            key={post.id}
            component="a"
            href="https://www.instagram.com/sweetbaskets"
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              position: 'relative',
              paddingBottom: '100%',
              overflow: 'hidden',
              borderRadius: 2,
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              cursor: 'pointer',
              '&:hover': {
                transform: 'scale(1.05)',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)',
              },
              '&:hover::after': {
                opacity: 1,
              },
              '&::after': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'linear-gradient(45deg, rgba(233, 30, 99, 0.8), rgba(63, 91, 169, 0.8))',
                opacity: 0,
                transition: 'opacity 0.3s ease',
                borderRadius: '8px',
              },
            }}
          >
            <img
              src={post.image}
              alt={post.alt}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                borderRadius: '8px',
              }}
            />
            <Box
              sx={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                zIndex: 2,
                opacity: 0,
                transition: 'opacity 0.3s ease',
                '&:hover': {
                  opacity: 1,
                },
              }}
            >
              <InstagramIcon sx={{ fontSize: 40, color: 'white' }} />
            </Box>
          </Box>
        ))}
      </Box>

      <Box sx={{ textAlign: 'center' }}>
        <Button
          component="a"
          href="https://www.instagram.com/sweetbaskets"
          target="_blank"
          rel="noopener noreferrer"
          variant="contained"
          color="secondary"
          size="large"
          startIcon={<InstagramIcon />}
          sx={{
            px: 4,
            py: 1.5,
          }}
        >
          Follow Us on Instagram
        </Button>
      </Box>
    </Box>
  );
}

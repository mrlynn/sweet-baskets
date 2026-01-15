'use client';

import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';
import ShareIcon from '@mui/icons-material/Share';

interface SocialShareProps {
  url?: string;
  title?: string;
  description?: string;
}

export default function SocialShare({
  url = typeof window !== 'undefined' ? window.location.href : '',
  title = 'Sweet Baskets - Bringing Comfort Through Care',
  description = 'Help us bring joy to children in hospitals and elderly individuals through personalized care baskets.'
}: SocialShareProps) {

  const shareOnFacebook = () => {
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      '_blank',
      'width=600,height=400'
    );
  };

  const shareOnTwitter = () => {
    window.open(
      `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
      '_blank',
      'width=600,height=400'
    );
  };

  const shareOnLinkedIn = () => {
    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
      '_blank',
      'width=600,height=400'
    );
  };

  const shareViaEmail = () => {
    window.location.href = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(description + '\n\n' + url)}`;
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text: description,
          url,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    }
  };

  return (
    <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
      <Tooltip title="Share on Facebook">
        <IconButton
          onClick={shareOnFacebook}
          sx={{
            color: 'primary.main',
            '&:hover': { bgcolor: 'primary.light', color: 'white' }
          }}
        >
          <FacebookIcon />
        </IconButton>
      </Tooltip>

      <Tooltip title="Share on Twitter">
        <IconButton
          onClick={shareOnTwitter}
          sx={{
            color: 'primary.main',
            '&:hover': { bgcolor: 'primary.light', color: 'white' }
          }}
        >
          <TwitterIcon />
        </IconButton>
      </Tooltip>

      <Tooltip title="Share on LinkedIn">
        <IconButton
          onClick={shareOnLinkedIn}
          sx={{
            color: 'primary.main',
            '&:hover': { bgcolor: 'primary.light', color: 'white' }
          }}
        >
          <LinkedInIcon />
        </IconButton>
      </Tooltip>

      <Tooltip title="Share via Email">
        <IconButton
          onClick={shareViaEmail}
          sx={{
            color: 'primary.main',
            '&:hover': { bgcolor: 'primary.light', color: 'white' }
          }}
        >
          <EmailIcon />
        </IconButton>
      </Tooltip>

      {typeof navigator !== 'undefined' && 'share' in navigator && (
        <Tooltip title="Share">
          <IconButton
            onClick={handleNativeShare}
            sx={{
              color: 'secondary.main',
              '&:hover': { bgcolor: 'secondary.light', color: 'white' }
            }}
          >
            <ShareIcon />
          </IconButton>
        </Tooltip>
      )}
    </Box>
  );
}

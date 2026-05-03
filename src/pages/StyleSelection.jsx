// src/pages/StyleSelection.jsx
import React from 'react';
import { 
  Container, 
  Grid, 
  Typography, 
  Box, 
  Card, 
  CardMedia, 
  CardContent, 
  CardActionArea,
  Breadcrumbs,
  Link as MuiLink,
  Fade,
  useTheme
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { Link, useNavigate } from 'react-router-dom';
import HomeIcon from '@mui/icons-material/Home';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

// Custom styled components
const StyledCard = styled(Card)(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  position: 'relative',
  overflow: 'hidden',
  borderRadius: theme.spacing(2),
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: theme.shadows[10],
    '& .MuiCardMedia-root': {
      transform: 'scale(1.05)',
    },
    '& .card-overlay': {
      opacity: 0.7,
    },
  },
}));

const CardOverlay = styled(Box)(({ theme }) => ({
  position: 'absolute',
  bottom: 0,
  left: 0,
  right: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.6)',
  color: 'white',
  padding: theme.spacing(2),
  transition: 'opacity 0.3s ease',
  opacity: 0.8,
}));

// Define style images and descriptions
const styleDetails = {
  ArtDeco: {
    image: '/Houzz/ArtDeco/ArtDeco_0650.jpg',
    description: 'Bold geometry, rich colors, and lavish ornamentation from the 1920s and 30s.'
  },
  Classic: {
    image: '/Houzz/Classic/Classic_0850.jpg',
    description: 'Timeless elegance with symmetrical balance and traditional elements.'
  },
  Glamour: {
    image: '/Houzz/Glamour/Glamour_0300.jpg',
    description: 'Luxurious and sophisticated with opulent finishes and dramatic details.'
  },
  Modern: {
    image: '/Houzz/Modern/Modern_0450.jpg',
    description: 'Clean lines, minimal decoration, and open spaces define this contemporary style.'
  },
  Rustic: {
    image: '/Houzz/Rustic/Rustic_0100.jpg',
    description: 'Natural materials and warm tones create cozy, inviting atmospheres.'
  },
  Scandinavian: {
    image: '/Houzz/Scandinavian/Scandinavian_1050.jpg',
    description: 'Minimalist and functional with clean lines, light colors, and natural elements.'
  },
  Industrial: {
    image: '/Houzz/Modern/Modern_0500.jpg', // Using Modern as a placeholder for Industrial
    description: 'Raw and unfinished aesthetic with exposed brick, metal, and wood elements.'
  },
  Vintage: {
    image: '/Houzz/Classic/Classic_0900.jpg', // Using Classic as a placeholder for Vintage
    description: 'Nostalgic charm with antique furniture and retro elements from various eras.'
  }
};

const StyleSelection = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  
  // Define the 8 architectural styles available
  const styles = ['ArtDeco', 'Classic', 'Glamour', 'Industrial', 'Modern', 'Rustic', 'Scandinavian', 'Vintage'];
  
  const handleStyleClick = (style) => {
    navigate(`/style/${style}`);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Breadcrumb Navigation */}
      <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 4 }}>
        <MuiLink 
          component={Link} 
          to="/" 
          color="inherit" 
          sx={{ 
            display: 'flex', 
            alignItems: 'center',
            '&:hover': { color: theme.palette.primary.main }
          }}
        >
          <HomeIcon sx={{ mr: 0.5 }} fontSize="small" />
          Home
        </MuiLink>
        <Typography color="text.primary">Architectural Styles</Typography>
      </Breadcrumbs>
      
      {/* Page Header */}
      <Box sx={{ mb: 6, textAlign: 'center' }}>
        <Typography 
          variant="h3" 
          component="h1" 
          sx={{ 
            fontWeight: 'bold',
            mb: 2,
            background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Discover Your Ideal Style
        </Typography>
        <Typography 
          variant="h6" 
          color="text.secondary"
          sx={{ 
            maxWidth: '800px', 
            mx: 'auto',
            mb: 2 
          }}
        >
          Select an architectural style to explore designs and create your personalized space
        </Typography>
      </Box>
      
      {/* Style Gallery */}
      <Grid container spacing={4}>
        {styles.map((style, index) => (
          <Fade in={true} style={{ transitionDelay: `${index * 100}ms` }} key={style}>
            <Grid item xs={12} sm={6} md={4} lg={3}>
              <StyledCard onClick={() => handleStyleClick(style)}>
                <CardActionArea sx={{ height: '100%' }}>
                  <CardMedia
                    component="img"
                    height="240"
                    image={styleDetails[style]?.image || `/placeholder-${style.toLowerCase()}.jpg`}
                    alt={style}
                    sx={{ 
                      transition: 'transform 0.5s ease',
                      objectFit: 'cover'
                    }}
                  />
                  <CardOverlay className="card-overlay">
                    <Typography variant="h6" component="div" sx={{ fontWeight: 'bold', mb: 0.5 }}>
                      {style}
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.8 }}>
                      {styleDetails[style]?.description || "Explore this unique architectural style."}
                    </Typography>
                    <Box 
                      sx={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        mt: 1,
                        color: theme.palette.primary.light 
                      }}
                    >
                      <Typography variant="body2" sx={{ mr: 0.5 }}>
                        View Designs
                      </Typography>
                      <ArrowForwardIcon fontSize="small" />
                    </Box>
                  </CardOverlay>
                </CardActionArea>
              </StyledCard>
            </Grid>
          </Fade>
        ))}
      </Grid>

      {/* Information Box */}
      <Box 
        sx={{ 
          mt: 8, 
          p: 4, 
          borderRadius: 4,
          backgroundColor: theme.palette.grey[50],
          border: `1px solid ${theme.palette.grey[200]}`,
          textAlign: 'center'
        }}
      >
        <Typography variant="h5" gutterBottom sx={{ fontWeight: 'medium' }}>
          Not sure which style fits you?
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: '800px', mx: 'auto' }}>
          Each architectural style has unique characteristics that reflect different aesthetics and 
          functional approaches. Browse through our gallery to find inspiration and discover which style 
          resonates with your personal taste.
        </Typography>
      </Box>
    </Container>
  );
};

export default StyleSelection;
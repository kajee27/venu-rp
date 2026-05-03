import React from 'react';
import { 
  Box, 
  Button, 
  Typography, 
  Container, 
  Grid, 
  Paper,
  Card,
  CardMedia,
  CardContent,
  Divider,
  useTheme
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { Link } from 'react-router-dom';
import ExploreIcon from '@mui/icons-material/Explore';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';

// Custom styled components
const HeroSection = styled(Box)(({ theme }) => ({
  backgroundImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: 'white',
  padding: theme.spacing(15, 2),
  borderRadius: theme.spacing(2),
  marginBottom: theme.spacing(6),
  position: 'relative',
  overflow: 'hidden',
  '&::after': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundImage: 'url("/background-pattern.png")', // You can add a subtle pattern image here
    opacity: 0.1,
    zIndex: 1,
  },
}));

const FeatureCard = styled(Card)(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: theme.shadows[10],
  },
}));

const StyledButton = styled(Button)(({ theme }) => ({
  borderRadius: '30px',
  padding: theme.spacing(1.5, 4),
  fontSize: '1rem',
  fontWeight: 'bold',
  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
  transition: 'transform 0.2s ease',
  '&:hover': {
    transform: 'scale(1.05)',
    boxShadow: '0 6px 25px rgba(0, 0, 0, 0.15)',
  },
}));

const Home = () => {
  const theme = useTheme();
  
  // Sample architecture styles with images
  const styles = [
    { 
      name: 'Modern', 
      image: '/Houzz/Modern/Modern_0450.jpg',
      description: 'Clean lines, minimal decoration, and open spaces define this contemporary style.' 
    },
    { 
      name: 'Rustic', 
      image: '/Houzz/Rustic/Rustic_0100.jpg',
      description: 'Natural materials and warm tones create cozy, inviting atmospheres.' 
    },
    { 
      name: 'Art Deco', 
      image: '/Houzz/ArtDeco/ArtDeco_0650.jpg',
      description: 'Bold geometry, rich colors, and lavish ornamentation from the 1920s and 30s.' 
    },
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Hero Section */}
      <HeroSection>
        <Container maxWidth="md" sx={{ position: 'relative', zIndex: 2 }}>
          <Typography 
            variant="h2" 
            component="h1" 
            sx={{ 
              fontWeight: 'bold',
              mb: 2,
              textShadow: '0 2px 10px rgba(0,0,0,0.2)'
            }}
          >
            Transform Your Space with AI
          </Typography>
          <Typography 
            variant="h5" 
            sx={{ 
              mb: 4,
              opacity: 0.9,
              maxWidth: '700px',
              lineHeight: 1.6 
            }}
          >
            Discover your perfect architectural style and visualize custom designs tailored to your preferences.
          </Typography>
          <StyledButton 
            variant="contained" 
            color="secondary" 
            component={Link} 
            to="/style"
            size="large"
            startIcon={<ExploreIcon />}
          >
            Explore Styles
          </StyledButton>
        </Container>
      </HeroSection>

      {/* Featured Styles Section */}
      <Box sx={{ mb: 8 }}>
        <Typography 
          variant="h4" 
          component="h2" 
          align="center" 
          sx={{ mb: 1, fontWeight: 'bold' }}
        >
          Discover Popular Styles
        </Typography>
        <Typography 
          variant="subtitle1" 
          align="center" 
          color="text.secondary" 
          sx={{ mb: 4 }}
        >
          Browse through our collection of architectural designs
        </Typography>
        
        <Grid container spacing={4}>
          {styles.map((style) => (
            <Grid item xs={12} sm={4} key={style.name}>
              <FeatureCard>
                <CardMedia
                  component="img"
                  height="240"
                  image={style.image}
                  alt={style.name}
                  sx={{ objectFit: 'cover' }}
                />
                <CardContent>
                  <Typography gutterBottom variant="h5" component="div" sx={{ fontWeight: 'medium' }}>
                    {style.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {style.description}
                  </Typography>
                </CardContent>
              </FeatureCard>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* How It Works Section */}
      <Paper 
        elevation={0} 
        sx={{ 
          p: 5, 
          mb: 8, 
          borderRadius: 4,
          bgcolor: theme.palette.grey[50],
          border: `1px solid ${theme.palette.grey[200]}`
        }}
      >
        <Typography 
          variant="h4" 
          component="h2" 
          align="center" 
          sx={{ mb: 1, fontWeight: 'bold' }}
        >
          How It Works
        </Typography>
        <Typography 
          variant="subtitle1" 
          align="center" 
          color="text.secondary" 
          sx={{ mb: 5 }}
        >
          Three simple steps to transform your space
        </Typography>
        
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Box textAlign="center">
              <Box sx={{ 
                width: 80, 
                height: 80, 
                borderRadius: '50%', 
                bgcolor: 'primary.main', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                mb: 2,
                mx: 'auto',
                color: 'white',
                fontSize: '2rem',
                fontWeight: 'bold'
              }}>
                1
              </Box>
              <Typography variant="h6" sx={{ mb: 1, fontWeight: 'medium' }}>
                Choose a Style
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Explore different architectural styles and find the one that speaks to you.
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box textAlign="center">
              <Box sx={{ 
                width: 80, 
                height: 80, 
                borderRadius: '50%', 
                bgcolor: 'primary.main', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                mb: 2,
                mx: 'auto',
                color: 'white',
                fontSize: '2rem',
                fontWeight: 'bold'
              }}>
                2
              </Box>
              <Typography variant="h6" sx={{ mb: 1, fontWeight: 'medium' }}>
                Select a Design
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Browse through curated designs and select one that resonates with your vision.
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box textAlign="center">
              <Box sx={{ 
                width: 80, 
                height: 80, 
                borderRadius: '50%', 
                bgcolor: 'primary.main', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                mb: 2,
                mx: 'auto',
                color: 'white',
                fontSize: '2rem',
                fontWeight: 'bold'
              }}>
                3
              </Box>
              <Typography variant="h6" sx={{ mb: 1, fontWeight: 'medium' }}>
                Customize & Generate
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Personalize colors, furniture, and details using AI to create your perfect space.
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* Call to Action */}
      <Box 
        sx={{ 
          textAlign: 'center', 
          p: 6, 
          borderRadius: 4,
          background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
          color: 'white',
          mb: 4
        }}
      >
        <Typography variant="h4" component="h2" sx={{ mb: 2, fontWeight: 'bold' }}>
          Ready to Transform Your Space?
        </Typography>
        <Typography variant="h6" sx={{ mb: 4, opacity: 0.9, maxWidth: '700px', mx: 'auto' }}>
          Explore architectural styles and create custom designs that reflect your unique taste.
        </Typography>
        <StyledButton 
          variant="contained" 
          color="secondary" 
          component={Link} 
          to="/style"
          size="large"
          startIcon={<AutoAwesomeIcon />}
          sx={{ 
            bgcolor: 'white', 
            color: 'primary.main',
            '&:hover': {
              bgcolor: 'white',
            }
          }}
        >
          Get Started Now
        </StyledButton>
      </Box>
      
      {/* Footer */}
      <Divider sx={{ mb: 4 }} />
      <Typography variant="body2" color="text.secondary" align="center" sx={{ pb: 4 }}>
        © {new Date().getFullYear()} Architecture Style Finder | Powered by Stable Diffusion and AI
      </Typography>
    </Container>
  );
};

export default Home;
// src/pages/StyleGallery.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Container,
  Grid, 
  Card,
  CardMedia, 
  CardContent, 
  Typography, 
  Button, 
  Dialog,
  Box,
  Paper,
  Divider,
  IconButton,
  Breadcrumbs,
  Link as MuiLink,
  Skeleton,
  Chip,
  Slide,
  Fade,
  useTheme,
  CircularProgress
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { Link } from 'react-router-dom';
import CloseIcon from '@mui/icons-material/Close';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import HomeIcon from '@mui/icons-material/Home';
import FavoriteIcon from '@mui/icons-material/Favorite';
import InfoIcon from '@mui/icons-material/Info';
import DesignCustomizer from '../components/DesignCustomizer';
import { generateCustomDesign } from '../services/designService';

// Map each style to its specific image range
const styleImageRanges = {
  ArtDeco: { start: 603, end: 801 },
  Classic: { start: 803, end: 1001 },
  Glamour: { start: 201, end: 402 },
  Modern: { start: 403, end: 602 },
  Rustic: { start: 1, end: 200 },
  Scandinavian: { start: 1003, end: 1138 },
};

// Style descriptions
const styleDescriptions = {
  ArtDeco: "Bold geometric patterns, vibrant colors, and luxurious materials define Art Deco style, popular in the 1920s and 30s.",
  Classic: "Timeless elegance with symmetrical designs, refined details, and traditional elements inspired by Greek and Roman architecture.",
  Glamour: "Opulent and dramatic interiors with luxurious fabrics, bold colors, and statement pieces that exude sophistication.",
  Modern: "Clean lines, minimal decoration, and a focus on functionality characterize this contemporary style that emerged in the mid-20th century.",
  Rustic: "Natural materials, weathered textures, and earthy tones create warm, inviting spaces with a connection to nature.",
  Scandinavian: "Light, airy spaces with minimal decoration, functional furniture, and natural elements define this Nordic-inspired aesthetic.",
};

// Custom styled components
const DesignCard = styled(Card)(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  borderRadius: theme.spacing(2),
  overflow: 'hidden',
  position: 'relative',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: theme.shadows[10],
    '& .image-overlay': {
      opacity: 1,
    },
  },
}));

const ImageOverlay = styled(Box)(({ theme }) => ({
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.3)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  opacity: 0,
  transition: 'opacity 0.3s ease',
  zIndex: 1,
}));

// Update the DialogContent styled component
const DialogContent = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3),
  position: 'relative',
  maxHeight: '90vh',
  overflow: 'auto',
  [theme.breakpoints.up('md')]: {
    padding: theme.spacing(4),
  },
}));

const StyleGalleryPage = () => {
  const { styleId } = useParams();
  const navigate = useNavigate();
  const theme = useTheme();
  
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);
  const [recommendedImages, setRecommendedImages] = useState([]);
  const [openRecommendationsDialog, setOpenRecommendationsDialog] = useState(false);
  const [selectedRecommendation, setSelectedRecommendation] = useState(null);
  const [showCustomizer, setShowCustomizer] = useState(false);
  const [generatedImage, setGeneratedImage] = useState(null);
  const [generatingDesign, setGeneratingDesign] = useState(false);
  const [showGeneratedResult, setShowGeneratedResult] = useState(false);
  
  useEffect(() => {
    // Function to dynamically load images based on selected styleId
    const loadImages = () => {
      setLoading(true);
      const imagePaths = [];
      const styleRange = styleImageRanges[styleId];

      if (styleRange) {
        // Limit to first 12 images for better performance
        const limit = Math.min(styleRange.start + 11, styleRange.end);
        for (let i = styleRange.start; i <= limit; i++) {
          const imagePath = `/Houzz/${styleId}/${styleId}_${String(i).padStart(4, '0')}.jpg`;
          imagePaths.push(imagePath);
        }
        setImages(imagePaths);
        setTimeout(() => setLoading(false), 500); // Simulate loading for smoother UX
      } else {
        setLoading(false);
      }
    };

    loadImages();
  }, [styleId]);

  // Function to handle image selection
  const handleImageSelect = (image) => {
    setSelectedImage(image);
    setOpenRecommendationsDialog(true);
    generateRandomRecommendations();
    // Reset these states when selecting a new image
    setSelectedRecommendation(null);
    setShowCustomizer(false);
    setGeneratedImage(null);
    setShowGeneratedResult(false);
  };

  // Function to generate random 5 image recommendations from the same style
  const generateRandomRecommendations = () => {
    const recommendedImages = [];
    const styleRange = styleImageRanges[styleId];

    if (styleRange) {
      // Generate random 5 images from the same style
      const availableIndices = [];
      for (let i = styleRange.start; i <= styleRange.end; i++) {
        availableIndices.push(i);
      }
      
      // Shuffle and take 5
      for (let i = 0; i < 5 && availableIndices.length > 0; i++) {
        const randomIndex = Math.floor(Math.random() * availableIndices.length);
        const selectedIndex = availableIndices.splice(randomIndex, 1)[0];
        const imagePath = `/Houzz/${styleId}/${styleId}_${String(selectedIndex).padStart(4, '0')}.jpg`;
        recommendedImages.push(imagePath);
      }
      
      setRecommendedImages(recommendedImages);
    }
  };

  // Handle recommendation selection
  const handleRecommendationSelect = (image) => {
    setSelectedRecommendation(image);
    setShowCustomizer(true);
    setGeneratedImage(null);
    setShowGeneratedResult(false);
  };

  // Handle the generation of a customized design
  const handleGenerateDesign = async (imageData, prompt, colorTone, furniture) => {
    try {
      setGeneratingDesign(true);
      console.log("Sending to API service...");
      
      const generatedImageData = await generateCustomDesign(
        imageData,
        prompt,
        colorTone,
        furniture
      );
      
      console.log("Generated image received, length:", generatedImageData ? generatedImageData.length : 0);
      
      // Set the generated image data directly
      if (generatedImageData) {
        setGeneratedImage(generatedImageData);
        setShowGeneratedResult(true);
        console.log("State updated with generated image");
      } else {
        throw new Error("No image data received from API");
      }
    } catch (error) {
      console.error("Failed to generate design:", error);
      // Error handling is done in the DesignCustomizer component
    } finally {
      setGeneratingDesign(false);
    }
  };
  
  // Go back to recommendations
  const handleBackToRecommendations = () => {
    setShowCustomizer(false);
    setSelectedRecommendation(null);
    setGeneratedImage(null);
    setShowGeneratedResult(false);
  };

  // Close all dialogs
  const handleCloseDialog = () => {
    setOpenRecommendationsDialog(false);
    setSelectedRecommendation(null);
    setShowCustomizer(false);
    setGeneratedImage(null);
    setShowGeneratedResult(false);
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
        <MuiLink 
          component={Link} 
          to="/style" 
          color="inherit"
          sx={{ 
            '&:hover': { color: theme.palette.primary.main }
          }}
        >
          Architectural Styles
        </MuiLink>
        <Typography color="text.primary">{styleId}</Typography>
      </Breadcrumbs>
      
      {/* Page Header */}
      <Box sx={{ mb: 5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <Typography 
            variant="h3" 
            component="h1" 
            sx={{ 
              fontWeight: 'bold',
              mr: 2
            }}
          >
            {styleId} Designs
          </Typography>
          <Chip 
            icon={<InfoIcon />} 
            label="Style Info" 
            color="primary" 
            variant="outlined" 
            sx={{ cursor: 'pointer' }}
            onClick={() => {}}
          />
        </Box>
        <Typography 
          variant="subtitle1" 
          color="text.secondary"
          paragraph
        >
          {styleDescriptions[styleId] || `Explore our curated collection of ${styleId} designs and find your inspiration.`}
        </Typography>
      </Box>
      
      {/* Gallery Grid */}
      <Grid container spacing={3}>
        {loading ? (
          // Loading skeletons
          Array.from(new Array(9)).map((_, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Skeleton 
                variant="rectangular" 
                height={250} 
                sx={{ borderRadius: 2 }} 
                animation="wave" 
              />
              <Skeleton height={20} width="60%" sx={{ mt: 1 }} />
            </Grid>
          ))
        ) : (
          // Actual images
          images.map((image, index) => (
            <Grid 
              item 
              xs={12} 
              sm={6} 
              md={4} 
              key={index}
              sx={{ 
                opacity: 0,
                animation: 'fadeIn 0.5s forwards',
                animationDelay: `${index * 0.1}s`,
                '@keyframes fadeIn': {
                  '0%': { opacity: 0, transform: 'translateY(20px)' },
                  '100%': { opacity: 1, transform: 'translateY(0)' }
                }
              }}
            >
              <DesignCard onClick={() => handleImageSelect(image)}>
                <CardMedia
                  component="img"
                  height={250}
                  image={image}
                  alt={`${styleId} Design ${index + 1}`}
                  sx={{ objectFit: 'cover' }}
                />
                <ImageOverlay className="image-overlay">
                  <Button 
                    variant="contained" 
                    color="primary"
                    sx={{ 
                      borderRadius: '30px',
                      px: 3
                    }}
                  >
                    View Design
                  </Button>
                </ImageOverlay>
                <CardContent>
                  <Typography variant="subtitle1" sx={{ fontWeight: 'medium' }}>
                    {styleId} Design {index + 1}
                  </Typography>
                </CardContent>
              </DesignCard>
            </Grid>
          ))
        )}
      </Grid>

      {/* Dialog for recommendations and customization */}
      <Dialog
        open={openRecommendationsDialog}
        onClose={handleCloseDialog}
        maxWidth="lg"
        fullWidth
        TransitionComponent={Slide}
        TransitionProps={{ direction: 'up' }}
        PaperProps={{
          sx: {
            borderRadius: 3,
            maxHeight: '90vh',
            overflow: 'hidden'
          }
        }}
        scroll="paper" // Set the scrolling behavior
      >
        <DialogContent>
          <IconButton
            aria-label="close"
            onClick={handleCloseDialog}
            sx={{ position: 'absolute', right: 8, top: 8, zIndex: 2 }}
          >
            <CloseIcon />
          </IconButton>
          
          {!showCustomizer ? (
            // Recommendations View
            <Fade in={true}>
              <Box>
                <Typography 
                  variant="h4" 
                  gutterBottom 
                  sx={{ 
                    fontWeight: 'bold',
                    mb: 3
                  }}
                >
                  Similar Designs
                </Typography>
                <Typography variant="body1" paragraph color="text.secondary">
                  Choose one of these similar designs to customize with AI:
                </Typography>
                
                <Grid container spacing={3}>
                  {recommendedImages.map((image, index) => (
                    <Grid 
                      item 
                      xs={12} 
                      sm={6} 
                      md={4} 
                      key={index}
                      sx={{ 
                        opacity: 0,
                        animation: 'fadeIn 0.5s forwards',
                        animationDelay: `${index * 0.1}s`,
                        '@keyframes fadeIn': {
                          '0%': { opacity: 0, transform: 'translateY(10px)' },
                          '100%': { opacity: 1, transform: 'translateY(0)' }
                        }
                      }}
                    >
                      <DesignCard 
                        sx={{ 
                          cursor: 'pointer'
                        }}
                        onClick={() => handleRecommendationSelect(image)}
                      >
                        <CardMedia
                          component="img"
                          height={200}
                          image={image}
                          alt={`Recommended Design ${index + 1}`}
                          sx={{ objectFit: 'cover' }}
                        />
                        <ImageOverlay className="image-overlay">
                          <Button 
                            variant="contained" 
                            color="primary"
                            sx={{ 
                              borderRadius: '30px',
                              px: 3
                            }}
                          >
                            Customize
                          </Button>
                        </ImageOverlay>
                        <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Typography variant="subtitle1">
                            Design Option {index + 1}
                          </Typography>
                          <IconButton color="primary" size="small">
                            <FavoriteIcon />
                          </IconButton>
                        </CardContent>
                      </DesignCard>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            </Fade>
          ) : (
            // Customization View with Results
            <Fade in={true}>
              <Box>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <IconButton 
                    onClick={handleBackToRecommendations}
                    sx={{ mr: 2 }}
                  >
                    <ArrowBackIcon />
                  </IconButton>
                  <Typography 
                    variant="h4" 
                    sx={{ 
                      fontWeight: 'bold'
                    }}
                  >
                    Customize Your Design
                  </Typography>
                </Box>
                
                <Grid container spacing={4}>
                  {/* Column 1: Selected Design and Input Form */}
                  <Grid item xs={12} md={6}>
                    <Paper 
                      elevation={0} 
                      sx={{ 
                        p: 3, 
                        mb: 3,
                        borderRadius: 3,
                        border: `1px solid ${theme.palette.grey[200]}`
                      }}
                    >
                      <Typography variant="h6" gutterBottom sx={{ fontWeight: 'medium' }}>
                        Selected Design
                      </Typography>
                      <Box sx={{ 
                        display: 'flex', 
                        justifyContent: 'center', 
                        mt: 2,
                        borderRadius: 2,
                        overflow: 'hidden',
                        boxShadow: theme.shadows[2]
                      }}>
                        <img 
                          src={selectedRecommendation} 
                          alt="Selected Design" 
                          style={{ 
                            width: '100%', 
                            height: 'auto', 
                            maxHeight: '300px', 
                            objectFit: 'contain' 
                          }} 
                        />
                      </Box>
                    </Paper>

                    {/* Form on small screens */}
                    <Box sx={{ display: { xs: 'block', md: 'none' } }}>
                      <DesignCustomizer 
                        selectedImage={selectedRecommendation}
                        onGenerate={handleGenerateDesign}
                        onBack={handleBackToRecommendations}
                        isLoading={generatingDesign}
                      />
                    </Box>
                  </Grid>
                  
                  {/* Column 2: Form on larger screens and Generated Result */}
                  <Grid item xs={12} md={6}>
                    {/* Only show form here on larger screens */}
                    <Box sx={{ display: { xs: 'none', md: 'block' }, mb: 3 }}>
                      <DesignCustomizer 
                        selectedImage={selectedRecommendation}
                        onGenerate={handleGenerateDesign}
                        onBack={handleBackToRecommendations}
                        isLoading={generatingDesign}
                      />
                    </Box>
                    
                    {/* Generated Result Container */}
                    {generatingDesign ? (
                      // Loading indicator during generation
                      <Box sx={{ 
                        display: 'flex', 
                        flexDirection: 'column', 
                        alignItems: 'center',
                        justifyContent: 'center',
                        height: '100%',
                        minHeight: '300px',
                        p: 4,
                        border: `1px dashed ${theme.palette.grey[300]}`,
                        borderRadius: 3,
                      }}>
                        <CircularProgress size={60} sx={{ mb: 2 }} />
                        <Typography variant="h6" gutterBottom>
                          Generating Your Custom Design
                        </Typography>
                        <Typography variant="body2" color="text.secondary" align="center">
                          Our AI is creating a personalized design based on your preferences...
                        </Typography>
                      </Box>
                    ) : generatedImage ? (
                      // Generated image result
                      <Fade in={true}>
                        <Paper elevation={0} sx={{ 
                          p: 3,
                          display: 'flex',
                          flexDirection: 'column',
                          borderRadius: 3,
                          border: `1px solid ${theme.palette.grey[200]}`
                        }}>
                          <Typography variant="h6" gutterBottom sx={{ fontWeight: 'medium' }}>
                            Your Generated Design
                          </Typography>
                          <Box sx={{ 
                            display: 'flex', 
                            flexDirection: 'column',
                            justifyContent: 'center', 
                            alignItems: 'center',
                            mb: 3,
                            mt: 2,
                          }}>
                            <img 
                              src={`data:image/png;base64,${generatedImage}`}
                              alt="AI Generated Design" 
                              style={{ 
                                maxWidth: '100%', 
                                maxHeight: '300px',
                                borderRadius: '8px',
                                boxShadow: '0 6px 20px rgba(0,0,0,0.12)'
                              }} 
                              onError={(e) => {
                                console.error("Error loading image");
                                e.target.style.display = 'none';
                              }}
                            />
                          </Box>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
                            <Button 
                              variant="outlined" 
                              color="primary"
                              onClick={handleBackToRecommendations}
                              startIcon={<ArrowBackIcon />}
                              sx={{ borderRadius: '30px', px: 3 }}
                            >
                              Try Different Design
                            </Button>
                            <Button 
                              variant="contained"
                              color="primary"
                              sx={{ borderRadius: '30px', px: 3 }}
                              onClick={() => {
                                // Create a download link for the generated image
                                const link = document.createElement('a');
                                link.href = `data:image/png;base64,${generatedImage}`;
                                link.download = `${styleId}-custom-design.png`;
                                document.body.appendChild(link);
                                link.click();
                                document.body.removeChild(link);
                              }}
                            >
                              Download Design
                            </Button>
                          </Box>
                        </Paper>
                      </Fade>
                    ) : (
                      // Empty state when no design has been generated yet
                      <Box sx={{ 
                        display: 'flex', 
                        flexDirection: 'column', 
                        alignItems: 'center',
                        justifyContent: 'center',
                        height: '100%',
                        minHeight: '300px',
                        p: 4,
                        border: `1px dashed ${theme.palette.grey[300]}`,
                        borderRadius: 3,
                      }}>
                        <Typography variant="h6" color="text.secondary" gutterBottom>
                          Your Design Will Appear Here
                        </Typography>
                        <Typography variant="body2" color="text.secondary" align="center">
                          Fill out the customization form and click "Generate Design" to see your personalized interior design.
                        </Typography>
                      </Box>
                    )}
                  </Grid>
                </Grid>
              </Box>
            </Fade>
          )}
        </DialogContent>
      </Dialog>
    </Container>
  );
};

export default StyleGalleryPage;
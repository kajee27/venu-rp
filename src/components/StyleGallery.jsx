import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Grid, Card, CardContent, Typography, Button, Modal } from '@mui/material';

// Map each style to its specific image range
const styleImageRanges = {
  ArtDeco: { start: 603, end: 801 },
  Classic: { start: 803, end: 1001 },
  Glamour: { start: 201, end: 402 },
  Modern: { start: 403, end: 602 },
  Rustic: { start: 1, end: 200 },
  Scandinavian: { start: 1003, end: 1138 },
};

const StyleGalleryPage = () => {
  const { styleId } = useParams();  // Get the styleId from the URL
  const [images, setImages] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);  // Store selected image
  const [recommendedImages, setRecommendedImages] = useState([]);  // Store recommended images
  const [openModal, setOpenModal] = useState(false);  // Modal to show recommendations

  useEffect(() => {
    // Function to dynamically load images based on selected styleId
    const loadImages = () => {
      const imagePaths = [];
      const styleRange = styleImageRanges[styleId];

      if (styleRange) {
        for (let i = styleRange.start; i <= styleRange.end; i++) {
          // Construct the image path based on the styleId and image index
          const imagePath = `/Houzz/${styleId}/${styleId}_${String(i).padStart(4, '0')}.jpg`;  // Corrected path format
          imagePaths.push(imagePath);
        }
        setImages(imagePaths);
      }
    };

    loadImages();
  }, [styleId]);  // Re-run when styleId changes

  // Function to handle image selection
  const handleImageSelect = (image) => {
    setSelectedImage(image);
    setOpenModal(true);  // Open modal to show recommendations
    generateRandomRecommendations();
  };

  // Function to generate random 5 image recommendations from the same style
  const generateRandomRecommendations = () => {
    const recommendedImages = [];
    const styleRange = styleImageRanges[styleId];

    // Generate random 5 images from the same style
    for (let i = 0; i < 5; i++) {
      const randomImageIndex = Math.floor(Math.random() * (styleRange.end - styleRange.start + 1)) + styleRange.start;
      const imagePath = `/Houzz/${styleId}/${styleId}_${String(randomImageIndex).padStart(4, '0')}.jpg`;
      recommendedImages.push(imagePath);
    }

    setRecommendedImages(recommendedImages);
  };

  // Close the modal
  const handleCloseModal = () => setOpenModal(false);

  return (
    <div style={{ padding: '20px' }}>
      <Typography variant="h4" gutterBottom>{styleId} Designs</Typography>
      <Grid container spacing={3}>
        {images.map((image, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}> {/* Responsive grid layout */}
            <Card>
              <img 
                src={image} 
                alt={`Design ${index + 1}`} 
                style={{ width: '100%', height: '200px', objectFit: 'cover' }} 
                onClick={() => handleImageSelect(image)}  // Handle image selection
              />
              <CardContent>
                <Typography variant="h6">Design {index + 1}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Modal for displaying recommended images */}
      <Modal
        open={openModal}
        onClose={handleCloseModal}
        aria-labelledby="recommendations-modal"
        aria-describedby="modal-to-show-recommended-images"
      >
        <div style={{ padding: '20px', backgroundColor: 'white', maxWidth: '800px', margin: '50px auto' }}>
          <Typography variant="h5" gutterBottom>Recommended Designs</Typography>
          <Grid container spacing={3}>
            {recommendedImages.map((image, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Card>
                  <img 
                    src={image} 
                    alt={`Recommended Design ${index + 1}`} 
                    style={{ width: '100%', height: '200px', objectFit: 'cover' }} 
                  />
                  <CardContent>
                    <Typography variant="h6">Recommended {index + 1}</Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
          <Button onClick={handleCloseModal} style={{ marginTop: '20px' }} variant="contained">Close</Button>
        </div>
      </Modal>
    </div>
  );
};

export default StyleGalleryPage;

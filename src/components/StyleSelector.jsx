// src/pages/StyleSelector.jsx
import React from 'react';
import { Button, Grid, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const styles = [
  "ArtDeco",
  "Classic",
  "Glamour",
  "Industrial",
  "Modern",
  "Rustic",
  "Scandinavian",
  "Vintage"
];

const StyleSelector = () => {
  const navigate = useNavigate();

  // Navigate to the gallery page for the selected style
  const handleStyleClick = (styleId) => {
    navigate(`/gallery/${styleId}`);
  };

  return (
    <div style={{ padding: '20px' }}>
      <Typography variant="h4" gutterBottom>Select an Architecture Style</Typography>
      <Grid container spacing={3}>
        {styles.map((styleId) => (
          <Grid item xs={6} sm={4} key={styleId}>
            <Button
              variant="contained"
              onClick={() => handleStyleClick(styleId)}
              style={{ width: '100%', height: '100px' }}
            >
              {styleId}
            </Button>
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default StyleSelector;

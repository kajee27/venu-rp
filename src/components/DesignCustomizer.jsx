// src/components/DesignCustomizer.jsx - Update for loading state
import React, { useState } from 'react';
import { 
  Box, 
  TextField, 
  Button, 
  Typography, 
  Grid, 
  CircularProgress, 
  Paper,
  Snackbar,
  Alert,
  MenuItem,
  Autocomplete,
  useTheme
} from '@mui/material';

const DesignCustomizer = ({ selectedImage, onGenerate, onBack, isLoading }) => {
  const theme = useTheme();
  const [colorTone, setColorTone] = useState('');
  const [furniture, setFurniture] = useState('');
  const [customPrompt, setCustomPrompt] = useState('');
  const [error, setError] = useState(null);
  const [showAlert, setShowAlert] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!colorTone && !furniture && !customPrompt) {
      setError("Please fill at least one field to customize the design");
      setShowAlert(true);
      return;
    }
    
    try {
      // Convert image to base64 if it's not already
      let imageData = selectedImage;
      if (!selectedImage.startsWith('data:')) {
        const response = await fetch(selectedImage);
        const blob = await response.blob();
        imageData = await new Promise((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result);
          reader.readAsDataURL(blob);
        });
      }
      
      // Call the generate function passed from parent
      await onGenerate(imageData, customPrompt, colorTone, furniture);
    } catch (err) {
      console.error("Error generating design:", err);
      setError("Failed to generate design. Please try again.");
      setShowAlert(true);
    }
  };

  const COLOR_TONES = [
    'Warm Earthy', 'Cool Blue', 'Modern Monochrome', 'Soft Pastels', 
    'Elegant Gold/Beige', 'Industrial Grey', 'Vibrant Interior', 'Minimalist White'
  ];

  const FURNITURE_STYLES = [
    'Minimalist Modern', 'Classic Wooden', 'Mid-Century Modern', 
    'Contemporary Glass', 'Rustic Farmhouse', 'Industrial Metal', 
    'Scandinavian Simple', 'Art Deco Luxury'
  ];

  const DETAIL_SUGGESTIONS = [
    'Yellow warm lighting', 'Bright sunlight from windows', 'Add indoor plants', 
    'Wooden flooring', 'Marble textures', 'High ceiling', 
    'Cozy ambient lighting', 'Modern art on walls'
  ];

  return (
    <Paper 
      elevation={0} 
      sx={{ 
        p: 3, 
        height: '100%', 
        borderRadius: 3,
        border: `1px solid ${theme.palette.grey[200]}`
      }}
    >
      <Typography variant="h6" gutterBottom sx={{ fontWeight: 'medium' }}>
        Personalize Your Design
      </Typography>
      
      <form onSubmit={handleSubmit}>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Autocomplete
              freeSolo
              options={COLOR_TONES}
              value={colorTone}
              onInputChange={(event, newValue) => {
                setColorTone(newValue);
              }}
              disabled={isLoading}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Color Tone"
                  variant="outlined"
                  placeholder="Select or type a color tone..."
                />
              )}
            />
          </Grid>
          
          <Grid item xs={12}>
            <Autocomplete
              freeSolo
              options={FURNITURE_STYLES}
              value={furniture}
              onInputChange={(event, newValue) => {
                setFurniture(newValue);
              }}
              disabled={isLoading}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Furniture Style"
                  variant="outlined"
                  placeholder="Select or type a furniture style..."
                />
              )}
            />
          </Grid>
          
          <Grid item xs={12}>
            <Autocomplete
              freeSolo
              options={DETAIL_SUGGESTIONS}
              value={customPrompt}
              onInputChange={(event, newValue) => {
                setCustomPrompt(newValue);
              }}
              disabled={isLoading}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Extra Details (Prompt)"
                  variant="outlined"
                  multiline
                  rows={3}
                  placeholder="e.g., yellow lights, more plants..."
                  helperText="Select a common detail or type your own"
                />
              )}
            />
          </Grid>
          
          <Grid item xs={12} sx={{ mt: 2, display: 'flex', gap: 2 }}>
            <Button 
              variant="outlined" 
              onClick={onBack}
              disabled={isLoading}
              sx={{ 
                flex: 1,
                borderRadius: '30px',
                py: 1
              }}
            >
              Back
            </Button>
            <Button 
              type="submit" 
              variant="contained" 
              disabled={isLoading}
              sx={{ 
                flex: 1,
                borderRadius: '30px',
                py: 1
              }}
            >
              {isLoading ? <CircularProgress size={24} /> : 'Generate Design'}
            </Button>
          </Grid>
        </Grid>
      </form>
      
      <Snackbar 
        open={showAlert} 
        autoHideDuration={6000} 
        onClose={() => setShowAlert(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={() => setShowAlert(false)} severity="error" sx={{ width: '100%' }}>
          {error}
        </Alert>
      </Snackbar>
    </Paper>
  );
};

export default DesignCustomizer;
import React from 'react';
import { Card, CardContent, Typography, Button } from '@mui/material';

const ImageCard = ({ imageUrl, title, onClick }) => {
  return (
    <Card>
      <img src={imageUrl} alt={title} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
      <CardContent>
        <Typography variant="h6">{title}</Typography>
        <Button variant="contained" fullWidth onClick={onClick}>
          View Similar Designs
        </Button>
      </CardContent>
    </Card>
  );
};

export default ImageCard;

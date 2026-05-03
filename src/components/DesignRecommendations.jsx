import React, { useEffect } from 'react';
import useStore from '../store/useStore';  // Import Zustand store
import { Grid, Card, CardContent, Typography } from '@mui/material';

const DesignRecommendations = () => {
  const recommendations = useStore((state) => state.recommendations); // Get recommendations from store

  useEffect(() => {
    // Here, fetch recommendations based on the selected design
    // For now, just set some dummy data to demonstrate
    const recommendedDesigns = [
      { id: 1, title: 'Similar Design 1', imageUrl: '/dataset/modern/1.jpg' },
      { id: 2, title: 'Similar Design 2', imageUrl: '/dataset/modern/2.jpg' },
      // More recommended designs...
    ];
    useStore.getState().setRecommendations(recommendedDesigns); // Update recommendations in store
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <Typography variant="h4" gutterBottom>Recommended Designs</Typography>
      <Grid container spacing={3}>
        {recommendations.map((design) => (
          <Grid item xs={3} key={design.id}>
            <Card>
              <img 
                src={design.imageUrl} 
                alt={design.title} 
                style={{ width: '100%', height: '200px', objectFit: 'cover' }} 
              />
              <CardContent>
                <Typography variant="h6">{design.title}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default DesignRecommendations;

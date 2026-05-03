// src/components/CustomButton.jsx
import React from 'react';
import { Button } from '@mui/material';

const CustomButton = ({ label, onClick }) => {
  return (
    <Button
      variant="contained"
      onClick={onClick}
      sx={{
        width: '100%',
        padding: '10px 20px',
        fontSize: '16px',
        backgroundColor: '#1976d2',
        '&:hover': {
          backgroundColor: '#1565c0',
        },
      }}
    >
      {label}
    </Button>
  );
};

export default CustomButton;

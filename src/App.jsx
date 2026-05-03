import React from 'react';
import { CssBaseline, ThemeProvider } from '@mui/material';
import { lightTheme } from './styles/theme';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import StyleSelection from './pages/StyleSelection';
import StyleGalleryPage from './pages/StyleGallery';
import DesignRecommendationsPage from './pages/DesignRecommendations';
import NotFound from './pages/NotFound';

import './styles/globals.css';

const App = () => {
  return (
    <ThemeProvider theme={lightTheme}>
      <CssBaseline />
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Router>
          <Navbar />
          <div style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/style" element={<StyleSelection />} />
              <Route path="/style/:styleId" element={<StyleGalleryPage />} />
              <Route path="/recommendations" element={<DesignRecommendationsPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </Router>
      </div>
    </ThemeProvider>
  );
};

export default App;
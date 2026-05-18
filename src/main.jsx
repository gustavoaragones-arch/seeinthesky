import './styles/globals.css';
import './styles/hero.css';
import './styles/cards.css';
import './styles/site.css';
import './styles/object-page.css';
import './styles/question-page.css';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import AppLayout from './components/AppLayout.jsx';
import About from './pages/about.jsx';
import Disclaimer from './pages/disclaimer.jsx';
import Andromeda from './pages/andromeda.jsx';
import BestTimeToSeeJupiter from './pages/bestTimeToSeeJupiter.jsx';
import CanYouSeeJupiterTonight from './pages/canYouSeeJupiterTonight.jsx';
import CanYouSeeSaturnWithATelescope from './pages/canYouSeeSaturnWithATelescope.jsx';
import Jupiter from './pages/jupiter.jsx';
import Mars from './pages/mars.jsx';
import Moon from './pages/moon.jsx';
import Orion from './pages/orion.jsx';
import Privacy from './pages/privacy.jsx';
import Saturn from './pages/saturn.jsx';
import SeeTonight from './pages/seeTonight.jsx';
import Venus from './pages/venus.jsx';
import WhatCanYouSeeWithA70mmTelescope from './pages/whatCanYouSeeWithA70mmTelescope.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/en/see-tonight" element={<SeeTonight />} />
            <Route path="/en/about" element={<About />} />
            <Route path="/en/moon" element={<Moon />} />
            <Route path="/en/jupiter" element={<Jupiter />} />
            <Route path="/en/saturn" element={<Saturn />} />
            <Route path="/en/mars" element={<Mars />} />
            <Route path="/en/venus" element={<Venus />} />
            <Route path="/en/andromeda" element={<Andromeda />} />
            <Route path="/en/orion" element={<Orion />} />
            <Route
              path="/en/can-you-see-saturn-with-a-telescope"
              element={<CanYouSeeSaturnWithATelescope />}
            />
            <Route
              path="/en/can-you-see-jupiter-tonight"
              element={<CanYouSeeJupiterTonight />}
            />
            <Route
              path="/en/what-can-you-see-with-a-70mm-telescope"
              element={<WhatCanYouSeeWithA70mmTelescope />}
            />
            <Route path="/en/best-time-to-see-jupiter" element={<BestTimeToSeeJupiter />} />
            <Route path="/en/privacy" element={<Privacy />} />
            <Route path="/en/disclaimer" element={<Disclaimer />} />
          </Route>
          <Route path="/" element={<Navigate to="/en/see-tonight" replace />} />
          <Route path="/en" element={<Navigate to="/en/see-tonight" replace />} />
          <Route path="*" element={<Navigate to="/en/see-tonight" replace />} />
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>
);

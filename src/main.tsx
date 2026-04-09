import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import router from 'routes/router.tsx';
import { CssBaseline } from '@mui/material';
import { ThemeContextProvider } from 'layouts/main-layout/topbar/Thema';
import BreakpointsProvider from 'providers/BreakpointsProvider';
import 'leaflet/dist/leaflet.css';
import LiveMap from 'pages/dashboard/liveMaps';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeContextProvider>
      <BreakpointsProvider>
        <CssBaseline />
        <LiveMap />
        <RouterProvider router={router} />
      </BreakpointsProvider>
    </ThemeContextProvider>
  </React.StrictMode>,
);

import React, { lazy, Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';

// Lazy Loading Pages
const OptinPage = lazy(() => import('./pages/OptinPage.jsx'));
const ThankYouPage = lazy(() => import('./pages/ThankYouPage.jsx'));

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter basename="/dexkor-optin-page">

      <Suspense fallback={<h2></h2>}>

        <Routes>
          <Route path="/" element={<OptinPage />} />
          <Route path="/thank-you" element={<ThankYouPage />} />
        </Routes>

      </Suspense>

    </BrowserRouter>
  </React.StrictMode>
);
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import OptinPage from './pages/OptinPage.jsx';
import ThankYouPage from './pages/ThankYouPage.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter basename="/dexkor-optin-page">
      <Routes>
        <Route path="/" element={<OptinPage />} />
        <Route path="/thank-you" element={<ThankYouPage />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
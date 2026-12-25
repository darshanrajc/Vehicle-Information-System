import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { AppProvider } from './context/AppContext';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import OwnersPage from './pages/OwnersPage';
import OwnerPage from './pages/OwnerPage';
import OwnerAddPage from './pages/OwnerAddPage';
import OwnerEditPage from './pages/OwnerEditPage';
import VehiclesPage from './pages/VehiclesPage';
import VehiclePage from './pages/VehiclePage';
import VehicleAddPage from './pages/VehicleAddPage';
import VehicleEditPage from './pages/VehicleEditPage';
import SearchPage from './pages/SearchPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  useEffect(() => {
    // Initialize AOS animation library
    AOS.init({
      duration: 800,
      once: false,
    });
  }, []);

  return (
    <AppProvider>
      <BrowserRouter>
        <div className="flex flex-col min-h-screen">
          <Header />
          
          <main className="flex-grow pt-24">
            <Routes>
              <Route path="/" element={<Home />} />
              
              {/* Owner Routes */}
              <Route path="/owners" element={<OwnersPage />} />
              <Route path="/owners/:id" element={<OwnerPage />} />
              <Route path="/owners/add" element={<OwnerAddPage />} />
              <Route path="/owners/edit/:id" element={<OwnerEditPage />} />
              
              {/* Vehicle Routes */}
              <Route path="/vehicles" element={<VehiclesPage />} />
              <Route path="/vehicles/:id" element={<VehiclePage />} />
              <Route path="/vehicles/add" element={<VehicleAddPage />} />
              <Route path="/vehicles/edit/:id" element={<VehicleEditPage />} />
              
              {/* Search Route */}
              <Route path="/search" element={<SearchPage />} />
              
              {/* 404 and fallback routes */}
              <Route path="/404" element={<NotFoundPage />} />
              <Route path="*" element={<Navigate to="/404" replace />} />
            </Routes>
          </main>
          
          <Footer />
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
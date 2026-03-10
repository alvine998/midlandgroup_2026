import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ScrollToTop from './components/ScrollToTop';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import CompanyOverview from './pages/CompanyOverview';
import VisionMission from './pages/VisionMission';
import Awards from './pages/Awards';
import Berita from './pages/Berita';
import BeritaDetail from './pages/BeritaDetail';
import Bisnis from './pages/Bisnis';
import Kontak from './pages/Kontak';
import Karir from './pages/Karir';
import Login from './pages/cms/Login';
import Dashboard from './pages/cms/Dashboard';
import NotFound from './pages/NotFound';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/company-overview" element={<CompanyOverview />} />
          <Route path="/vision-mission" element={<VisionMission />} />
          <Route path="/awards" element={<Awards />} />
          <Route path="/berita" element={<Berita />} />
          <Route path="/berita/:slug" element={<BeritaDetail />} />
          <Route path="/bisnis" element={<Bisnis />} />
          <Route path="/kontak" element={<Kontak />} />
          <Route path="/karir" element={<Karir />} />

          {/* CMS Routes */}
          <Route path="/cms/login" element={<Login />} />
          <Route path="/cms/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />

          {/* 404 Catch-all Route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;

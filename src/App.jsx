import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

// KaeruBox Pages
import LoginKaeru from './pages/kaeru/Login';
import OnboardingKaeru from './pages/kaeru/Onboarding';
import HomeDashboardKaeru from './pages/kaeru/HomeDashboard';
import BookPickupKaeru from './pages/kaeru/BookPickup';
import BookingConfirmationKaeru from './pages/kaeru/BookingConfirmation';
import BoxSizesRatesKaeru from './pages/kaeru/BoxSizesRates';
import FindStationsKaeru from './pages/kaeru/FindStations';
import HelpCenterKaeru from './pages/kaeru/HelpCenter';
import SupportChatKaeru from './pages/kaeru/SupportChat';
import TrackShipmentKaeru from './pages/kaeru/TrackShipment';

// RedLine Freight Pages
import DashboardOverview from './pages/redline/DashboardOverview';
import AllShipments from './pages/redline/AllShipments';
import DeliveryRequestForm from './pages/redline/DeliveryRequestForm';
import ReadyForPickup from './pages/redline/ReadyForPickup';
import ShipmentDetails from './pages/redline/ShipmentDetails';
import UserProfile from './pages/redline/UserProfile';
import StatusShipmentsList from './pages/redline/StatusShipmentsList';
import UIStyleGuide from './pages/redline/UIStyleGuide';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <Router>
      <Routes>
        {/* Default Route */}
        <Route path="/" element={<Navigate to="/kaeru/login" replace />} />
        
        {/* KaeruBox Routes */}
        <Route path="/kaeru/login" element={<LoginKaeru />} />
        <Route path="/kaeru/onboarding" element={<OnboardingKaeru />} />
        <Route path="/kaeru/home" element={<HomeDashboardKaeru />} />
        <Route path="/kaeru/book-pickup" element={<BookPickupKaeru />} />
        <Route path="/kaeru/booking-confirmation" element={<BookingConfirmationKaeru />} />
        <Route path="/kaeru/box-sizes-rates" element={<BoxSizesRatesKaeru />} />
        <Route path="/kaeru/find-stations" element={<FindStationsKaeru />} />
        <Route path="/kaeru/help-center" element={<HelpCenterKaeru />} />
        <Route path="/kaeru/support-chat" element={<SupportChatKaeru />} />
        <Route path="/kaeru/track-shipment" element={<TrackShipmentKaeru />} />
        
        {/* RedLine Freight Routes */}
        <Route path="/redline/dashboard" element={<DashboardOverview />} />
        <Route path="/redline/all-shipments" element={<AllShipments />} />
        <Route path="/redline/delivery-request" element={<DeliveryRequestForm />} />
        <Route path="/redline/ready-for-pickup" element={<ReadyForPickup />} />
        <Route path="/redline/shipment-details/:id" element={<ShipmentDetails />} />
        <Route path="/redline/profile" element={<UserProfile />} />
        <Route path="/redline/status-list" element={<StatusShipmentsList />} />
        <Route path="/redline/style-guide" element={<UIStyleGuide />} />
      </Routes>
    </Router>
  );
}

export default App;

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import MemberDashboard from './pages/MemberDashboard';
import DepositSaldo from './pages/DepositSaldo';
import PaketVPN from './pages/PaketVPN';
import OrderInvoice from './pages/OrderInvoice';
import ProfilKeamanan from './pages/ProfilKeamanan';
import ProgramReferral from './pages/ProgramReferral';
import ServiceDetails from './pages/ServiceDetails';
import MikroWireVelocity from './pages/MikroWireVelocity';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<MemberDashboard />} />
        <Route path="/deposit" element={<DepositSaldo />} />
        <Route path="/paket" element={<PaketVPN />} />
        <Route path="/order" element={<OrderInvoice />} />
        <Route path="/profil" element={<ProfilKeamanan />} />
        <Route path="/referral" element={<ProgramReferral />} />
        <Route path="/service" element={<ServiceDetails />} />
        <Route path="/velocity" element={<MikroWireVelocity />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

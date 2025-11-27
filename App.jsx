import { Routes, Route, useLocation } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import UploadProject from "./pages/UploadProject";
import Login from "./pages/Login";
import DiscoverPage from "./pages/DiscoverPage";
import Navbar from "./components/Navbar";
import DonationPage from "./pages/DonationPage";

export default function App() {
  const location = useLocation();

  // Hide Navbar only on Landingpage
  const hideNavbar = location.pathname === "/";

  return (
    <>
      {!hideNavbar && <Navbar />}

      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/discover" element={<DiscoverPage />} />
        <Route path="/upload" element={<UploadProject />} />
        <Route path="/login" element={<Login />} />

        {/* ⭐ Dynamic route for donation */}
        <Route path="/donate/:id" element={<DonationPage />} />
      </Routes>
    </>
  );
}

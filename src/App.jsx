import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import BookingForm from './components/BookingForm';
import Testimonials from './components/Testimonials';
import AboutTeam from './components/AboutTeam';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import AdminLayout from './admin/AdminLayout';
import AdminDashboard from './admin/AdminDashboard';
import DoctorsPage from './admin/DoctorsPage';
import ServicesPage from './admin/ServicesPage';
import MessagesPage from './admin/MessagesPage';
import CurrentBookingsPage from './admin/CurrentBookingsPage';

function PublicSite() {
  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WhyChooseUs />
        <BookingForm />
        <Testimonials />
        <AboutTeam />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      {/* Public Website — exactly as before */}
      <Route path="/" element={<PublicSite />} />

      {/* Admin Dashboard */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="doctors" element={<DoctorsPage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="current-bookings" element={<CurrentBookingsPage />} />
        <Route path="messages" element={<MessagesPage />} />
      </Route>
    </Routes>
  );
}

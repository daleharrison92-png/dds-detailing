import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Landing from './pages/Landing';
import Services from './pages/Services';
import About from './pages/About';
import Booking from './pages/Booking';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import AnimatedBackground from './components/AnimatedBackground';

// A wrapper to hide navbar/footer on specific routes
function Layout() {
  const location = useLocation();
  const isLandingPage = location.pathname === '/landing';

  if (isLandingPage) {
    return (
      <div className="relative min-h-screen">
        <AnimatedBackground />
        <Routes>
          <Route path="/landing" element={<Landing />} />
        </Routes>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen relative">
      <AnimatedBackground />
      <Navbar />
      <main className="flex-grow pt-[73px] relative z-10 w-full overflow-hidden">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/book" element={<Booking />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Layout />
    </Router>
  );
}

export default App;

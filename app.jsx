import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Header from './components/Layout/Header';
import Home from './pages/Home';
import Booking from './pages/Booking';

function App() {
  return (
    <HelmetProvider>
      <Router>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/booking" element={<Booking />} />
            </Routes>
            import { lazy, Suspense } from 'react';

const Home = lazy(() => import('./pages/Home'));
const Booking = lazy(() => import('./pages/Booking'));

// Loading component
const LoadingSpinner = () => (
  <div className="flex justify-center items-center h-64">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
  </div>
);

// In Routes:
<Suspense fallback={<LoadingSpinner />}>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/booking" element={<Booking />} />
  </Routes>
</Suspense>
          </main>
          <footer className="bg-gray-800 text-white text-center py-4 text-sm">
            <p>© 2026 FOSSEE Workshop Booking | All workshops are free</p>
          </footer>
        </div>
      </Router>
    </HelmetProvider>
  );
}

export default App;

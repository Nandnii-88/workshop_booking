import React, { lazy, Suspense, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Lazy load components for performance
const HeroSection = lazy(() => import('./components/HeroSection'));
const WorkshopCard = lazy(() => import('./components/WorkshopCard'));
const BookingModal = lazy(() => import('./components/BookingModal'));

function App() {
  const [selectedWorkshop, setSelectedWorkshop] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const workshops = [
    {
      id: 1,
      title: "Python Masterclass 🐍",
      description: "From basics to advanced concepts with hands-on projects",
      duration: "2 Days",
      level: "Beginner to Advanced",
      seats: 45,
      date: "May 15-16, 2026",
      time: "10:00 AM - 4:00 PM IST",
      instructor: "Dr. Rajesh Kumar",
      color: "from-blue-500 to-cyan-500",
      icon: "🐍"
    },
    {
      id: 2,
      title: "React Modern Development ⚛️",
      description: "Build modern web apps with React Hooks, Context API, and Next.js",
      duration: "3 Days",
      level: "Intermediate",
      seats: 38,
      date: "May 20-22, 2026",
      time: "2:00 PM - 6:00 PM IST",
      instructor: "Priya Sharma",
      color: "from-purple-500 to-pink-500",
      icon: "⚛️"
    },
    {
      id: 3,
      title: "Data Science Essentials 📊",
      description: "Learn Pandas, NumPy, Matplotlib, and basic ML algorithms",
      duration: "4 Days",
      level: "Beginner",
      seats: 50,
      date: "May 25-28, 2026",
      time: "11:00 AM - 3:00 PM IST",
      instructor: "Dr. Amit Patel",
      color: "from-green-500 to-emerald-500",
      icon: "📊"
    },
    {
      id: 4,
      title: "UI/UX Design Fundamentals 🎨",
      description: "Figma, user research, prototyping, and design systems",
      duration: "2 Days",
      level: "All Levels",
      seats: 30,
      date: "June 1-2, 2026",
      time: "1:00 PM - 5:00 PM IST",
      instructor: "Neha Gupta",
      color: "from-orange-500 to-red-500",
      icon: "🎨"
    },
    {
      id: 5,
      title: "Cloud Computing with AWS ☁️",
      description: "EC2, S3, Lambda, and cloud architecture patterns",
      duration: "3 Days",
      level: "Intermediate",
      seats: 35,
      date: "June 5-7, 2026",
      time: "9:00 AM - 1:00 PM IST",
      instructor: "Vikram Singh",
      color: "from-yellow-500 to-amber-500",
      icon: "☁️"
    },
    {
      id: 6,
      title: "DevOps Bootcamp 🚀",
      description: "Docker, Kubernetes, Jenkins, and CI/CD pipelines",
      duration: "5 Days",
      level: "Advanced",
      seats: 25,
      date: "June 10-14, 2026",
      time: "3:00 PM - 7:00 PM IST",
      instructor: "Arjun Reddy",
      color: "from-indigo-500 to-purple-500",
      icon: "🚀"
    }
  ];

  const openBookingModal = (workshop) => {
    setSelectedWorkshop(workshop);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Background Pattern */}
      <div className="fixed inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(0,0,0,0.1) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">W</span>
              </div>
              <span className="font-bold text-xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Workshop Hub
              </span>
            </div>
            
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-700 hover:text-blue-600 transition-colors">Home</a>
              <a href="#workshops" className="text-gray-700 hover:text-blue-600 transition-colors">Workshops</a>
              <a href="#features" className="text-gray-700 hover:text-blue-600 transition-colors">Features</a>
              <a href="#testimonials" className="text-gray-700 hover:text-blue-600 transition-colors">Testimonials</a>
            </div>

            <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold hover:shadow-lg transition-all hover:scale-105">
              Sign In
            </button>
          </div>
        </div>
      </nav>

      <Suspense fallback={<LoadingSpinner />}>
        {/* Hero Section */}
        <HeroSection />

        {/* Workshops Section */}
        <div id="workshops" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Featured Workshops
              </span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Choose from our industry-leading workshops designed to boost your career
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {workshops.map((workshop, index) => (
              <WorkshopCard 
                key={workshop.id} 
                workshop={workshop} 
                index={index}
                onBook={() => openBookingModal(workshop)}
              />
            ))}
          </div>
        </div>

        {/* Features Section */}
        <div id="features" className="bg-gradient-to-r from-blue-600 to-purple-600 py-16 mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center text-white mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Us?</h2>
              <p className="text-blue-100">Learn from the best in the industry</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { icon: "👨‍🏫", title: "Expert Instructors", desc: "Industry professionals with 10+ years experience" },
                { icon: "🎓", title: "Certificate", desc: "Get recognized certification upon completion" },
                { icon: "💻", title: "Hands-on Projects", desc: "Real-world projects and assignments" },
                { icon: "🤝", title: "Lifetime Access", desc: "Access to recordings and materials forever" }
              ].map((feature, i) => (
                <div key={i} className="text-center text-white">
                  <div className="text-4xl mb-3">{feature.icon}</div>
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-blue-100 text-sm">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Booking Modal */}
        <AnimatePresence>
          {isModalOpen && selectedWorkshop && (
            <BookingModal 
              workshop={selectedWorkshop} 
              onClose={() => setIsModalOpen(false)} 
            />
          )}
        </AnimatePresence>

        <ToastContainer position="top-right" />
      </Suspense>
    </div>
  );
}

const LoadingSpinner = () => (
  <div className="flex justify-center items-center h-64">
    <div className="relative">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"></div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="h-8 w-8 bg-blue-600 rounded-full animate-pulse"></div>
      </div>
    </div>
  </div>
);

export default App;

import { Link } from 'react-router-dom';
import Button from '../components/UI/Button';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container-mobile py-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
          Learn Skills That Matter
        </h1>
        <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
          Join our free workshops and boost your career with practical knowledge
        </p>
        <Link to="/booking">
          <Button>Book Your Spot Now →</Button>
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-3xl mb-3">🎓</div>
            <h3 className="font-semibold mb-2">Expert Trainers</h3>
            <p className="text-gray-600 text-sm">Learn from industry professionals</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-3xl mb-3">💻</div>
            <h3 className="font-semibold mb-2">Hands-on Projects</h3>
            <p className="text-gray-600 text-sm">Build real-world applications</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-3xl mb-3">🎫</div>
            <h3 className="font-semibold mb-2">100% Free</h3>
            <p className="text-gray-600 text-sm">No hidden charges, just learning</p>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useForm } from 'react-hook-form';
import { useState } from 'react';
import Button from '../UI/Button';
import SuccessModal from './SuccessModal';

export default function BookingForm() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const workshops = [
    { id: 'python', name: 'Python for Beginners', price: 'Free', date: 'May 15, 2026' },
    { id: 'react', name: 'React Modern Development', price: 'Free', date: 'May 20, 2026' },
    { id: 'data-science', name: 'Data Science Essentials', price: 'Free', date: 'May 25, 2026' }
  ];

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    
    // Simulate API call (replace with actual endpoint)
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    console.log('Booking data:', data);
    setIsSubmitting(false);
    setShowSuccess(true);
    reset();
    
    // Auto-hide modal after 3 seconds
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="max-w-md mx-auto bg-white rounded-xl shadow-lg p-6 space-y-5">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Workshop Registration</h2>
        
        {/* Name Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Full Name *
          </label>
          <input
            {...register('name', { required: 'Name is required', minLength: { value: 2, message: 'Minimum 2 characters' } })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter your full name"
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
        </div>

        {/* Email Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email Address *
          </label>
          <input
            type="email"
            {...register('email', { 
              required: 'Email is required', 
              pattern: { value: /^\S+@\S+$/i, message: 'Invalid email format' }
            })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="you@example.com"
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
        </div>

        {/* Workshop Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Select Workshop *
          </label>
          <select
            {...register('workshop', { required: 'Please select a workshop' })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Choose a workshop</option>
            {workshops.map(w => (
              <option key={w.id} value={w.id}>
                {w.name} - {w.date} ({w.price})
              </option>
            ))}
          </select>
          {errors.workshop && <p className="text-red-500 text-sm mt-1">{errors.workshop.message}</p>}
        </div>

        {/* Phone (optional) */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Phone Number (Optional)
          </label>
          <input
            type="tel"
            {...register('phone')}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="+91 12345 67890"
          />
        </div>

        <Button type="submit" isLoading={isSubmitting}>
          Book Workshop
        </Button>
      </form>

      {showSuccess && <SuccessModal onClose={() => setShowSuccess(false)} />}
    </>
  );
}

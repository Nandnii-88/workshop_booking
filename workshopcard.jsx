import React from 'react';
import { motion } from 'framer-motion';

const WorkshopCard = ({ workshop, index, onBook }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="group relative bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
    >
      {/* Gradient top bar */}
      <div className={`h-2 bg-gradient-to-r ${workshop.color}`}></div>
      
      <div className="p-6">
        {/* Icon and title */}
        <div className="flex items-start justify-between mb-4">
          <div className={`text-4xl bg-gradient-to-r ${workshop.color} bg-clip-text text-transparent`}>
            {workshop.icon}
          </div>
          <div className="flex items-center space-x-1">
            <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="text-sm text-gray-600">4.9 (128 reviews)</span>
          </div>
        </div>

        <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
          {workshop.title}
        </h3>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {workshop.description}
        </p>

        {/* Workshop details */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-500">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {workshop.date}
          </div>
          <div className="flex items-center text-sm text-gray-500">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {workshop.time}
          </div>
          <div className="flex items-center text-sm text-gray-500">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            {workshop.instructor}
          </div>
        </div>

        {/* Seats indicator */}
        <div className="mb-4">
          <div className="flex justify-between text-xs mb-1">
            <span className="text-gray-600">Available Seats</span>
            <span className="font-semibold text-blue-600">{workshop.seats} left</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full transition-all duration-500"
              style={{ width: `${(workshop.seats / 50) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Book button */}
        <button
          onClick={onBook}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 rounded-full font-semibold hover:shadow-lg transition-all hover:scale-105"
        >
          Book Now →
        </button>

        {/* Level badge */}
        <div className="absolute top-4 right-4">
          <span className={`text-xs px-2 py-1 rounded-full ${
            workshop.level === 'Beginner' ? 'bg-green-100 text-green-700' :
            workshop.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
            'bg-red-100 text-red-700'
          }`}>
            {workshop.level}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default WorkshopCard;

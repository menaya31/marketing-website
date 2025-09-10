'use client';

import { useState, useEffect } from 'react';

const images = [
  {
    src: '/images/workshop1.jpg',
    caption: 'Our Workshop Exterior',
    description: 'Spacious and fully equipped with modern facilities.',
    position: 'left',
  },
  {
    src: '/images/workshop2.jpg',
    caption: 'Technicians at Work',
    description: 'Our skilled team ensures precision in every repair.',
    position: 'right',
  },
  {
    src: '/images/workshop3.jpg',
    caption: 'High-Quality Vehicle Repairs',
    description: 'Delivering reliable, long-lasting results for your car.',
    position: 'left', // changed from center to left
  },
];

export default function ImageCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 4000);
    return () => clearInterval(intervalId);
  }, []);

  const currentImage = images[currentIndex];

  // Decide alignment based on position
  const alignmentClasses = {
    left: "left-8 items-start text-left",
    right: "right-8 items-end text-right",
  };

  return (
    <div className="relative w-full overflow-hidden">
      {/* Image container */}
      <div className="w-full h-96 md:h-[600px] lg:h-[700px] overflow-hidden rounded-lg mx-auto">
        <img
          src={currentImage.src}
          alt={currentImage.caption}
          className="object-cover w-full h-full transition-opacity duration-1000 ease-in-out"
        />
      </div>

      {/* Caption Overlay with dynamic alignment */}
      <div
        key={currentIndex}
        className={`absolute inset-y-0 flex flex-col justify-center bg-black/30 
                   text-white p-6 rounded-lg max-w-lg animate-fadeIn 
                   ${alignmentClasses[currentImage.position]}`}
      >
        <h2 className="text-2xl md:text-4xl font-bold mb-2">
          {currentImage.caption}
        </h2>
        <p className="text-md md:text-lg">{currentImage.description}</p>
      </div>
    </div>
  );
}

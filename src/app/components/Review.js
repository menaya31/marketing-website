"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "John Frederick",
    text: "Highly recommend Paint Master – Welisara for vehicle repairs and painting. I’ve worked with them for over 8 years, and their service has always been reliable and professional.",
    rating: 5,
  },
  {
    name: "Jude Fernando",
    text: "Very reliable and professional workshop. Good customer service and friendly management and most importantly skilled workforce. Highly recommend for any vehicle repairs and related services.",
    rating: 5,
  },
  {
    name: "Raveen Seneviratne",
    text: "Paint Master being my repair center for the past 5 years. It has offered the best quality paint work for the best price. Quick service with minimum hassle.",
    rating: 4,
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            What Customers Say About Us
          </h2>
          <p className="mt-4 text-lg text-gray-700">
            Real experiences from our happy customers on Google.
          </p>
        </motion.div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative bg-white shadow-lg p-6 hover:shadow-2xl transition-all duration-300 rounded-2xl"
            >
              
              {/* Rating Stars */}
              <div className="flex items-center mb-3">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-gray-700 mb-4 italic">"{review.text}"</p>

              {/* Reviewer Name */}
              <h4 className="font-semibold text-gray-900">- {review.name}</h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

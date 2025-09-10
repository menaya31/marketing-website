"use client";

import { motion } from "framer-motion";
import { FaTools, FaCarCrash } from "react-icons/fa";
import { FaSprayCan } from "react-icons/fa6";
import { MessageCircle, MessageSquare } from "lucide-react";
import { Phone, Mail, Facebook } from "lucide-react";

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-purple-50 to-pink-50 flex flex-col items-center justify-center px-6 py-12">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: false, amount: 0.2 }}
        className="max-w-4xl text-center"
      >
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
          Restoring Rides, <span className="text-blue-800">Rebuilding Trust</span>
        </h1>
        <p className="mt-4 text-lg md:text-xl text-gray-700">
          Over <span className="font-bold text-red-600">22 years of excellence</span> in accident repair & custom painting.
        </p>
      </motion.div>

      {/* Animated Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-6xl w-full">
        {[
          {
            icon: <FaCarCrash size={40} className="text-red-600" />,
            title: "Accident Repair",
            desc: "From minor dents to major collision damage, we make your car look brand new.",
          },
          {
            icon: <FaSprayCan size={40} className="text-red-600" />,
            title: "Custom Painting",
            desc: "Premium finishes & flawless color matching to bring your car’s style alive.",
          },
          {
            icon: <FaTools size={40} className="text-red-600" />,
            title: "Workshop Expertise",
            desc: "Backed by skilled technicians, cutting-edge tools & years of trust.",
          },
        ].map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: false, amount: 0.2 }}
            className="bg-white shadow-xl rounded-2xl p-8 flex flex-col items-center text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border-t-4 border-blue-800"
          >
            {service.icon}
            <h3 className="text-xl font-semibold mt-4 text-gray-800">{service.title}</h3>
            <p className="mt-2 text-gray-600">{service.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Story Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        viewport={{ once: false, amount: 0.2 }}
        className="mt-20 max-w-4xl text-center"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Our Story
        </h2>
        <p className="text-lg text-gray-700 leading-relaxed">
          Since 2003, our workshop has been a trusted name in vehicle restoration. With a
          perfect blend of craftsmanship and technology, we’ve transformed thousands of
          damaged cars into road-ready masterpieces. Our commitment to quality, precision,
          and customer satisfaction has kept us ahead for over two decades.
        </p>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
  <div>
    <h3 className="text-3xl font-bold text-blue-800">20+</h3>
    <p className="text-gray-600 mt-2">Years of Excellence</p>
  </div>
  <div>
    <h3 className="text-3xl font-bold text-blue-800">5000+</h3>
    <p className="text-gray-600 mt-2">Vehicles Restored</p>
  </div>
  <div>
    <h3 className="text-3xl font-bold text-blue-800">1000+</h3>
    <p className="text-gray-600 mt-2">Happy Customers</p>
  </div>
</div>


      {/* Call to Action */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        viewport={{ once: false, amount: 0.2 }}
        className="mt-16 flex flex-col sm:flex-row justify-center items-center gap-6"
      >
        {/* WhatsApp Button */}
        <a
          href="https://wa.me/94771234567" // Replace with your WhatsApp business number
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-8 py-4 bg-green-500 text-white rounded-full shadow-lg hover:bg-green-700 transition-all duration-300 text-lg font-semibold"
        >
          <MessageCircle className="w-5 h-5" />
          WhatsApp Us
        </a>

        {/* Messenger Button */}
        <a
          href="https://m.me/YourPageUsername" // Replace with your FB Page Messenger link
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-8 py-4 text-white rounded-full shadow-lg transition-all duration-300 text-lg font-semibold bg-gradient-to-r from-blue-600 via-purple-600 to-red-500 hover:opacity-90"
        >
          <MessageSquare className="w-5 h-5" />
          Message Us
        </a>
      </motion.div>
    </div>
  );
}

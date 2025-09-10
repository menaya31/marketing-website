"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const services = [
  {
    title: "Vehicle Painting",
    desc: "Premium painting services with flawless finishes and custom color options.",
    img: "/images/v-painting.jpg",
  },
  {
    title: "Vehicle Repairing",
    desc: "From minor fixes to major repairs, we restore vehicles to perfect condition.",
    img: "/images/v-repair.jpg",
  },
  {
    title: "Auto Tinkering",
    desc: "Equipped with advanced tools to handle dents and body repairs with precision.",
    img: "/images/v-tikering.jpg",
  },
  {
    title: "Plastic Welding",
    desc: "Professional plastic welding services to repair cracked or broken vehicle bumpers, panels, ensuring durability",
    img: "/images/welding.jpg",
  },
  {
    title: "Undercoating",
    desc: "High-quality undercoating to protect your vehicle’s underbody from rust, corrosion, and road damage",
    img: "/images/undercoat.jpg",
  },
  {
    title: "Insurance Claims & Personel Jobs",
    desc: "We handle insurance claims and personal automotive jobs with reliable, stress-free service tailored to your needs",
    img: "/images/insurance.jpg",
  },
];

export default function Services() {
  return (
    <section className="py-20 bg-gradient-to-b from-pink-50 via-purple-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-20">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false, amount: 0.2 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Our Services
          </h2>
          <p className="mt-4 text-lg text-gray-700">
            Delivering quality and excellence with every repair and paint job.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: false, amount: 0.2 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 max-w-sm mx-auto"
            >
              {/* Image */}
              <div className="h-40 w-full overflow-hidden">
                <Image
                  src={service.img}
                  alt={service.title}
                  width={400}
                  height={300}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold text-gray-800">
                  {service.title}
                </h3>
                <p className="mt-2 text-gray-600">{service.desc}</p>
                <a
                  href="/contact"
                  className="inline-block mt-4 px-5 py-2 bg-blue-800 text-white text-sm font-medium rounded-full hover:bg-blue-700 transition-colors duration-300"
                >
                  Learn More
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// src/app/components/ContactSection.jsx
"use client";

export default function ContactSection() {
  return (
    <section className="bg-gray-900 py-16 px-6 flex flex-col md:flex-row md:justify-center md:gap-8">
      {/* Left Side Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-center md:text-left">
        {/* Address */}
        <div className="bg-white shadow-md rounded-lg p-6">
          <div className="text-3xl text-blue-600 mb-3">📍</div>
          <h3 className="font-bold text-gray-800">OUR MAIN OFFICE</h3>
          <p className="text-gray-600">SoHo 94 Broadway St<br />New York, NY 1001</p>
        </div>

        {/* Phone */}
        <div className="bg-white shadow-md rounded-lg p-6">
          <div className="text-3xl text-blue-600 mb-3">📞</div>
          <h3 className="font-bold text-gray-800">PHONE NUMBER</h3>
          <p className="text-gray-600">234-9876-5400<br />888-0123-4567 (Toll Free)</p>
        </div>

        {/* Fax */}
        <div className="bg-white shadow-md rounded-lg p-6">
          <div className="text-3xl text-blue-600 mb-3">📠</div>
          <h3 className="font-bold text-gray-800">FAX</h3>
          <p className="text-gray-600">1-234-567-8900</p>
        </div>

        {/* Email */}
        <div className="bg-white shadow-md rounded-lg p-6">
          <div className="text-3xl text-blue-600 mb-3">✉️</div>
          <h3 className="font-bold text-gray-800">EMAIL</h3>
          <p className="text-blue-600">hello@theme.com</p>
        </div>
      </div>

      {/* Right Side Form */}
      <div className="bg-blue-900 text-white rounded-lg shadow-lg p-8 w-full md:w-[400px] mt-10 md:mt-0">
        <h2 className="text-2xl font-bold mb-6">Contact Us</h2>
        <form className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Enter your Name"
            className="p-3 rounded bg-white text-black focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="email"
            placeholder="Enter a valid email address"
            className="p-3 rounded bg-white text-black focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <textarea
            placeholder="Your Message"
            rows={4}
            className="p-3 rounded bg-white text-black focus:outline-none focus:ring-2 focus:ring-blue-400"
          ></textarea>
          <button
            type="submit"
            className="bg-white text-blue-900 font-bold py-2 px-4 rounded hover:bg-gray-200 transition"
          >
            SUBMIT
          </button>
        </form>
      </div>
    </section>
  );
}

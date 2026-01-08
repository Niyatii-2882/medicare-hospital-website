"use client";
import React from 'react';
import Image from 'next/image';
import fileImage from '../image/file.svg';

export default function HospitalHome() {
  const services = [
    { 
      title: "Cardiology", 
      desc: "Expert heart care and diagnostics.",
      icon: "❤️"
    },
    { 
      title: "Pediatrics", 
      desc: "Specialized medical care for children.",
      icon: "👶"
    },
    { 
      title: "Emergency", 
      desc: "24/7 immediate critical care services.",
      icon: "🚑"
    },
    { 
      title: "Neurology", 
      desc: "Advanced brain and nerve treatments.",
      icon: "🧠"
    }
  ];

  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* Navigation */}
      <nav className="flex justify-between items-center p-6 border-b sticky top-0 bg-white z-50">
        <h1 className="text-2xl font-bold text-blue-700">MediCare Hospital</h1>
        <div className="space-x-6 hidden md:flex items-center">
          <a href="/about" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600">About</a>
          <a href="/services" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600">Services</a>
          <a href="/reviews" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600">Reviews</a>
          <a href="/appointment" target="_blank" rel="noopener noreferrer" className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition">
            Book Appointment
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-6 text-center bg-blue-50">
        <h2 className="text-4xl md:text-6xl font-extrabold mb-4 text-gray-800">
          Compassionate Care, <br/> Advanced Medicine
        </h2>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          Providing world-class healthcare with the latest technology and a human touch.
        </p>
        <div className="flex justify-center gap-4">
          <a href="/appointment" target="_blank" rel="noopener noreferrer" className="bg-blue-600 text-white px-8 py-3 rounded-md text-lg font-semibold shadow-lg hover:bg-blue-700">
            Patient Portal
          </a>
          <a href="/services" target="_blank" rel="noopener noreferrer" className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-md text-lg font-semibold hover:bg-blue-50">
            Our Services
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 max-w-5xl mx-auto flex flex-col md:row items-center gap-12">
        <div className="flex-1">
          <h3 className="text-3xl font-bold mb-4">About Our Hospital</h3>
          <p className="text-gray-600 leading-relaxed mb-4">
            Dedicated to serving our community since 1995, MediCare Hospital has grown into a leading regional medical center.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Our mission is to provide accessible, high-quality healthcare to every patient through innovation and excellence.
          </p>
        </div>
        <div className="flex-1 w-full h-64 rounded-2xl flex items-center justify-center">
          <Image 
            src={fileImage} 
            alt="Hospital facility" 
            width={200} 
            height={200}
            className="rounded-lg"
          />
        </div>
      </section> 

      {/* Services Grid */}
      <section id="services" className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-12">Our Specialized Services</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, i) => (
              <div key={i} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
                <div className="w-16 h-16 bg-blue-100 rounded-full mb-4 mx-auto flex items-center justify-center">
                  <span className="text-2xl">{s.icon}</span>
                </div>
                <h4 className="font-bold text-xl mb-2 text-blue-700">{s.title}</h4>
                <p className="text-gray-500 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-20 px-6 max-w-6xl mx-auto">
        <h3 className="text-3xl font-bold mb-12 text-center">What Our Patients Say</h3>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-lg italic border-l-4 border-blue-600 shadow-sm bg-blue-50/30">
            "The cardiology team was incredible. They saved my life and were there for my family every step of the way." 
            <br/><span className="not-italic font-bold block mt-2 text-blue-700">— John D.</span>
          </div>
          <div className="bg-white p-6 rounded-lg italic border-l-4 border-blue-600 shadow-sm bg-blue-50/30">
            "Best pediatric experience I've ever had. My daughter was comfortable and the doctors were so thorough." 
            <br/><span className="not-italic font-bold block mt-2 text-blue-700">— Sarah M.</span>
          </div>
        </div>
      </section>

      {/* AI Assistant Trigger Placeholder */}
      <div className="fixed bottom-6 right-6">
        <button className="bg-blue-600 text-white w-16 h-16 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform">
          💬
        </button>
      </div>
    </main>
  );
}
"use client";
import React from 'react';
import Image from 'next/image';
import fileImage from '../../image/file.svg';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* Navigation */}
      <nav className="flex justify-between items-center p-6 border-b sticky top-0 bg-white z-50">
        <h1 className="text-2xl font-bold text-blue-700">
          <a href="/">MediCare Hospital</a>
        </h1>
        <div className="space-x-6 hidden md:flex items-center">
          <a href="/about" className="hover:text-blue-600 font-semibold text-blue-600">About</a>
          <a href="/services" className="hover:text-blue-600">Services</a>
          <a href="/reviews" className="hover:text-blue-600">Reviews</a>
          <a href="/appointment" className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition">
            Book Appointment
          </a>
        </div>
      </nav>

      {/* About Content */}
      <section className="py-20 px-6 max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold mb-8 text-center">About MediCare Hospital</h2>
        
        <div className="flex flex-col md:flex-row items-center gap-12 mb-12">
          <div className="flex-1">
            <h3 className="text-3xl font-bold mb-4">Our Story</h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              Dedicated to serving our community since 1995, MediCare Hospital has grown into a leading regional medical center.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Our mission is to provide accessible, high-quality healthcare to every patient through innovation and excellence.
            </p>
            <p className="text-gray-600 leading-relaxed">
              With over 500 dedicated healthcare professionals and state-of-the-art medical equipment, we continue to set new standards in patient care.
            </p>
          </div>
          <div className="flex-1 w-full h-64 rounded-2xl flex items-center justify-center">
            <Image 
              src={fileImage} 
              alt="Hospital facility" 
              width={300} 
              height={200}
              className="rounded-lg"
            />
          </div>
        </div>

        {/* Mission & Values */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-blue-50 p-8 rounded-xl">
            <h4 className="text-2xl font-bold mb-4 text-blue-700">Our Mission</h4>
            <p className="text-gray-600">
              To provide compassionate, comprehensive healthcare services that improve the health and well-being of our community through clinical excellence, innovation, and personalized care.
            </p>
          </div>
          <div className="bg-blue-50 p-8 rounded-xl">
            <h4 className="text-2xl font-bold mb-4 text-blue-700">Our Values</h4>
            <ul className="text-gray-600 space-y-2">
              <li>• Compassionate patient-centered care</li>
              <li>• Clinical excellence and safety</li>
              <li>• Innovation in medical technology</li>
              <li>• Community partnership and service</li>
            </ul>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="text-3xl font-bold text-blue-600 mb-2">500+</div>
            <div className="text-gray-600">Healthcare Professionals</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="text-3xl font-bold text-blue-600 mb-2">25+</div>
            <div className="text-gray-600">Medical Specialties</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="text-3xl font-bold text-blue-600 mb-2">50,000+</div>
            <div className="text-gray-600">Patients Served Annually</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="text-3xl font-bold text-blue-600 mb-2">24/7</div>
            <div className="text-gray-600">Emergency Care</div>
          </div>
        </div>
      </section>
    </main>
  );
}
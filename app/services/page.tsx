"use client";
import React from 'react';

export default function ServicesPage() {
  const services = [
    { 
      title: "Cardiology", 
      desc: "Expert heart care and diagnostics. Our cardiology department offers comprehensive cardiac services including diagnostic testing, interventional procedures, and cardiac rehabilitation.",
      icon: "❤️",
      features: ["ECG & Stress Testing", "Cardiac Catheterization", "Pacemaker Implantation", "Heart Surgery"]
    },
    { 
      title: "Pediatrics", 
      desc: "Specialized medical care for children. Our pediatric team provides comprehensive healthcare for infants, children, and adolescents in a child-friendly environment.",
      icon: "👶",
      features: ["Well-Child Checkups", "Immunizations", "Pediatric Surgery", "Child Development"]
    },
    { 
      title: "Emergency", 
      desc: "24/7 immediate critical care services. Our emergency department is equipped to handle all types of medical emergencies with rapid response times.",
      icon: "🚑",
      features: ["Trauma Care", "Critical Care", "Emergency Surgery", "Ambulance Services"]
    },
    { 
      title: "Neurology", 
      desc: "Advanced brain and nerve treatments. Our neurology department specializes in diagnosing and treating disorders of the nervous system.",
      icon: "🧠",
      features: ["Brain Imaging", "Stroke Treatment", "Epilepsy Care", "Neurosurgery"]
    },
    {
      title: "Orthopedics",
      desc: "Comprehensive bone and joint care. Our orthopedic specialists treat injuries and conditions affecting the musculoskeletal system.",
      icon: "🦴",
      features: ["Joint Replacement", "Sports Medicine", "Fracture Care", "Physical Therapy"]
    },
    {
      title: "Oncology",
      desc: "Advanced cancer care and treatment. Our oncology team provides comprehensive cancer treatment with the latest therapies and technologies.",
      icon: "🎗️",
      features: ["Chemotherapy", "Radiation Therapy", "Surgical Oncology", "Cancer Screening"]
    }
  ];

  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* Navigation */}
      <nav className="flex justify-between items-center p-6 border-b sticky top-0 bg-white z-50">
        <h1 className="text-2xl font-bold text-blue-700">
          <a href="/">MediCare Hospital</a>
        </h1>
        <div className="space-x-6 hidden md:flex items-center">
          <a href="/about" className="hover:text-blue-600">About</a>
          <a href="/services" className="hover:text-blue-600 font-semibold text-blue-600">Services</a>
          <a href="/reviews" className="hover:text-blue-600">Reviews</a>
          <a href="/appointment" className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition">
            Book Appointment
          </a>
        </div>
      </nav>

      {/* Services Header */}
      <section className="py-20 px-6 text-center bg-blue-50">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
          Our Specialized Services
        </h2>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          Comprehensive healthcare services delivered by our expert medical professionals using state-of-the-art technology.
        </p>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div key={i} className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-full mb-6 mx-auto flex items-center justify-center">
                <span className="text-3xl">{service.icon}</span>
              </div>
              <h3 className="font-bold text-2xl mb-4 text-blue-700 text-center">{service.title}</h3>
              <p className="text-gray-600 text-sm mb-6 leading-relaxed">{service.desc}</p>
              
              <div className="border-t pt-4">
                <h4 className="font-semibold text-gray-800 mb-3">Key Services:</h4>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="text-sm text-gray-600 flex items-center">
                      <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              
              <button className="w-full mt-6 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition">
                Learn More
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 px-6 bg-gray-50 text-center">
        <h3 className="text-3xl font-bold mb-4">Need More Information?</h3>
        <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
          Our medical staff is available to answer your questions and help you choose the right care for your needs.
        </p>
        <div className="flex justify-center gap-4">
          <a href="/appointment" className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
            Schedule Consultation
          </a>
          <a href="tel:+1234567890" className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition">
            Call Us Now
          </a>
        </div>
      </section>
    </main>
  );
}
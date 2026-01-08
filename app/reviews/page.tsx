"use client";
import React from 'react';

export default function ReviewsPage() {
  const reviews = [
    {
      name: "John D.",
      service: "Cardiology",
      rating: 5,
      review: "The cardiology team was incredible. They saved my life and were there for my family every step of the way. Dr. Smith explained everything clearly and the nursing staff was exceptional.",
      date: "December 2024"
    },
    {
      name: "Sarah M.",
      service: "Pediatrics",
      rating: 5,
      review: "Best pediatric experience I've ever had. My daughter was comfortable and the doctors were so thorough. The child-friendly environment made all the difference.",
      date: "November 2024"
    },
    {
      name: "Michael R.",
      service: "Emergency",
      rating: 5,
      review: "When I had my accident, the emergency team responded immediately. Their professionalism and quick action during a critical time was outstanding.",
      date: "October 2024"
    },
    {
      name: "Lisa K.",
      service: "Neurology",
      rating: 5,
      review: "Dr. Johnson and the neurology team helped me through a difficult diagnosis. Their expertise and compassionate care gave me hope and a clear treatment plan.",
      date: "September 2024"
    },
    {
      name: "Robert T.",
      service: "Orthopedics",
      rating: 5,
      review: "After my knee replacement surgery, the rehabilitation team was fantastic. I'm back to playing tennis thanks to their excellent care and support.",
      date: "August 2024"
    },
    {
      name: "Emily W.",
      service: "Oncology",
      rating: 5,
      review: "The oncology team provided not just medical treatment but emotional support throughout my cancer journey. I'm now in remission and grateful for their care.",
      date: "July 2024"
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={`text-xl ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}>
        ⭐
      </span>
    ));
  };

  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* Navigation */}
      <nav className="flex justify-between items-center p-6 border-b sticky top-0 bg-white z-50">
        <h1 className="text-2xl font-bold text-blue-700">
          <a href="/">MediCare Hospital</a>
        </h1>
        <div className="space-x-6 hidden md:flex items-center">
          <a href="/about" className="hover:text-blue-600">About</a>
          <a href="/services" className="hover:text-blue-600">Services</a>
          <a href="/reviews" className="hover:text-blue-600 font-semibold text-blue-600">Reviews</a>
          <a href="/appointment" className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition">
            Book Appointment
          </a>
        </div>
      </nav>

      {/* Reviews Header */}
      <section className="py-20 px-6 text-center bg-blue-50">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
          What Our Patients Say
        </h2>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          Real experiences from real patients who have received care at MediCare Hospital.
        </p>
        <div className="flex justify-center items-center gap-4">
          <div className="flex">
            {renderStars(5)}
          </div>
          <span className="text-2xl font-bold text-blue-600">4.9/5</span>
          <span className="text-gray-600">Based on 1,200+ reviews</span>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <div key={i} className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="flex">
                  {renderStars(review.rating)}
                </div>
                <span className="text-sm text-gray-500">{review.date}</span>
              </div>
              
              <p className="text-gray-700 italic mb-4 leading-relaxed">
                "{review.review}"
              </p>
              
              <div className="border-t pt-4">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-bold text-blue-700">{review.name}</p>
                    <p className="text-sm text-gray-600">{review.service} Patient</p>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 font-bold text-lg">
                      {review.name.charAt(0)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12">Patient Satisfaction Statistics</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="text-3xl font-bold text-blue-600 mb-2">98%</div>
              <div className="text-gray-600">Patient Satisfaction</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="text-3xl font-bold text-blue-600 mb-2">95%</div>
              <div className="text-gray-600">Would Recommend</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="text-3xl font-bold text-blue-600 mb-2">4.9</div>
              <div className="text-gray-600">Average Rating</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="text-3xl font-bold text-blue-600 mb-2">1,200+</div>
              <div className="text-gray-600">Total Reviews</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 text-center">
        <h3 className="text-3xl font-bold mb-4">Experience Quality Care Yourself</h3>
        <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
          Join thousands of satisfied patients who have received exceptional care at MediCare Hospital.
        </p>
        <a href="/appointment" className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
          Schedule Your Appointment
        </a>
      </section>
    </main>
  );
}
"use client";

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Linkedin, Facebook, Instagram, Menu, X, Send, Calendar, User, MessageSquare } from 'lucide-react';

const RiseAndShinePrototype = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    serviceType: '',
    preferredDate: '',
    message: ''
  });
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    console.log('Booking submitted:', formData);
    alert('Thank you! Your booking request has been submitted. We will contact you shortly.');
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    console.log('Newsletter signup:', newsletterEmail);
    alert('Thank you for subscribing to our newsletter!');
    setNewsletterEmail('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="flex items-center space-x-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-700 via-pink-400 to-amber-400 rounded-full flex items-center justify-center">
                    <div className="w-6 h-6 bg-white rounded-full"></div>
                  </div>
                  <span className="text-xl font-semibold text-purple-900">Rise & Shine</span>
                </div>
              </div>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              <a href="#about" className="text-gray-700 hover:text-purple-700 transition">About Us</a>
              <a href="#services" className="text-gray-700 hover:text-purple-700 transition">Services</a>
              <a href="#booking" className="text-gray-700 hover:text-purple-700 transition">Book Now</a>
              <a href="#contact" className="text-gray-700 hover:text-purple-700 transition">Contact</a>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-700 hover:text-purple-700"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#about" className="block px-3 py-2 text-gray-700 hover:bg-purple-50 rounded">About Us</a>
              <a href="#services" className="block px-3 py-2 text-gray-700 hover:bg-purple-50 rounded">Services</a>
              <a href="#booking" className="block px-3 py-2 text-gray-700 hover:bg-purple-50 rounded">Book Now</a>
              <a href="#contact" className="block px-3 py-2 text-gray-700 hover:bg-purple-50 rounded">Contact</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-purple-800 via-pink-300 to-amber-400 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Rise with Confidence
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-purple-100">
              Transformational Coaching for Leaders Who Lead with Heart
            </p>
            <a 
              href="#booking" 
              className="inline-block bg-white text-purple-900 px-8 py-3 rounded-full font-semibold hover:bg-purple-50 transition"
            >
              Start Your Journey
            </a>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-purple-900 mb-4">About Us</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-purple-700 to-amber-400 mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold text-purple-900 mb-4">Our Vision</h3>
              <p className="text-gray-700 mb-6">
                To see leaders rise with confidence and compassion, creating safe, resilient, and values-led workplaces and communities.
              </p>
              
              <h3 className="text-2xl font-semibold text-purple-900 mb-4">Our Mission</h3>
              <p className="text-gray-700 mb-6">
                We empower middle managers and emerging leaders—especially in high-pressure, safety-critical environments—to lead with calm confidence, emotional resilience, and purpose.
              </p>
              
              <p className="text-gray-700">
                Through the Mind Movies® transformational method and the Blue Ribbons Standing Strong Together™ values-based programs, we help leaders re-write limiting beliefs, build success habits, and create psychologically safe, high-performing teams where people feel seen, respected, and valued.
              </p>
            </div>
            
            <div className="space-y-6">
              <div className="bg-purple-50 p-6 rounded-lg">
                <h4 className="text-lg font-semibold text-purple-900 mb-2">Dignity & Respect</h4>
                <p className="text-gray-700">Every person matters. We create spaces where people feel seen, heard, and valued.</p>
              </div>
              
              <div className="bg-purple-50 p-6 rounded-lg">
                <h4 className="text-lg font-semibold text-purple-900 mb-2">Emotional Safety</h4>
                <p className="text-gray-700">Psychological safety is a core leadership capability, not a "soft skill".</p>
              </div>
              
              <div className="bg-purple-50 p-6 rounded-lg">
                <h4 className="text-lg font-semibold text-purple-900 mb-2">Resilience Under Pressure</h4>
                <p className="text-gray-700">Leaders can be strong and human. We build capacity to lead calmly and effectively.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section id="services" className="py-16 bg-gradient-to-b from-purple-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-purple-900 mb-4">Our Programs</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-purple-700 to-amber-400 mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-700 to-pink-400 rounded-full mb-4"></div>
              <h3 className="text-xl font-semibold text-purple-900 mb-3">Mind Movies® Coaching</h3>
              <p className="text-gray-700">Transform limiting beliefs and build success habits through our proven transformational method.</p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition">
              <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-amber-400 rounded-full mb-4"></div>
              <h3 className="text-xl font-semibold text-purple-900 mb-3">Blue Ribbons Leadership</h3>
              <p className="text-gray-700">Values-based programs that strengthen dignity, respect, and emotional safety in teams.</p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-700 to-amber-400 rounded-full mb-4"></div>
              <h3 className="text-xl font-semibold text-purple-900 mb-3">High-Pressure Leadership</h3>
              <p className="text-gray-700">Specialized coaching for leaders in safety-critical and FIFO environments.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Sign Up */}
      <section className="py-16 bg-gradient-to-r from-purple-800 via-pink-400 to-amber-400">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Stay Connected</h2>
            <p className="text-xl mb-8 text-purple-100">
              Subscribe to our newsletter for leadership insights, coaching tips, and transformational resources.
            </p>
            
            <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="flex-1 px-4 py-3 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
                />
                <button
                  type="submit"
                  className="bg-white text-purple-900 px-6 py-3 rounded-full font-semibold hover:bg-purple-50 transition flex items-center justify-center gap-2"
                >
                  <Send size={18} />
                  Subscribe
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section id="booking" className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-purple-900 mb-4">Book Your Session</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-purple-700 to-amber-400 mx-auto mb-4"></div>
            <p className="text-gray-700">Take the first step toward transformational leadership. Schedule your consultation today.</p>
          </div>
          
          <form onSubmit={handleBookingSubmit} className="bg-purple-50 p-8 rounded-lg shadow-md">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  <User size={18} className="inline mr-2" />
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Your name"
                />
              </div>
              
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  <Mail size={18} className="inline mr-2" />
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="your.email@example.com"
                />
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  <Phone size={18} className="inline mr-2" />
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="(optional)"
                />
              </div>
              
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Service Type *
                </label>
                <select
                  name="serviceType"
                  value={formData.serviceType}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">Select a service</option>
                  <option value="mind-movies">Mind Movies® Coaching</option>
                  <option value="blue-ribbons">Blue Ribbons Leadership</option>
                  <option value="high-pressure">High-Pressure Leadership</option>
                  <option value="consultation">Initial Consultation</option>
                </select>
              </div>
            </div>
            
            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2">
                <Calendar size={18} className="inline mr-2" />
                Preferred Date
              </label>
              <input
                type="date"
                name="preferredDate"
                value={formData.preferredDate}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            
            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2">
                <MessageSquare size={18} className="inline mr-2" />
                Message
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows="4"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Tell us about your goals and what you hope to achieve through coaching..."
              ></textarea>
            </div>
            
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-700 to-amber-400 text-white py-3 rounded-full font-semibold hover:shadow-lg transition"
            >
              Submit Booking Request
            </button>
          </form>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-gradient-to-b from-purple-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-purple-900 mb-4">Get In Touch</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-purple-700 to-amber-400 mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold text-purple-900 mb-6">Contact Information</h3>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <Mail className="text-purple-700 mt-1 mr-3 flex-shrink-0" size={20} />
                  <div>
                    <p className="font-semibold text-gray-900">Email</p>
                    <a href="mailto:wananane@hotmail.com" className="text-purple-700 hover:underline">
                      wananane@hotmail.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Phone className="text-purple-700 mt-1 mr-3 flex-shrink-0" size={20} />
                  <div>
                    <p className="font-semibold text-gray-900">Phone</p>
                    <a href="tel:+1234567890" className="text-purple-700 hover:underline">
                      +61 408 800 029
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <MapPin className="text-purple-700 mt-1 mr-3 flex-shrink-0" size={20} />
                  <div>
                    <p className="font-semibold text-gray-900">Location</p>
                    <p className="text-gray-700">Serving clients globally</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8">
                <h4 className="text-xl font-semibold text-purple-900 mb-4">Follow Us</h4>
                <div className="flex space-x-4">
                  <a 
                    href="https://linkedin.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gradient-to-br from-purple-700 to-pink-400 rounded-full flex items-center justify-center text-white hover:shadow-lg transition"
                  >
                    <Linkedin size={20} />
                  </a>
                  <a 
                    href="https://facebook.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gradient-to-br from-purple-700 to-pink-400 rounded-full flex items-center justify-center text-white hover:shadow-lg transition"
                  >
                    <Facebook size={20} />
                  </a>
                  <a 
                    href="https://instagram.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gradient-to-br from-purple-700 to-pink-400 rounded-full flex items-center justify-center text-white hover:shadow-lg transition"
                  >
                    <Instagram size={20} />
                  </a>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-semibold text-purple-900 mb-6">Quick Message</h3>
              <form className="space-y-4">
                <input
                  type="text"
                  placeholder="Name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <textarea
                  rows="4"
                  placeholder="Your message"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                ></textarea>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-700 to-amber-400 text-white py-3 rounded-full font-semibold hover:shadow-lg transition"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-purple-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-400 via-pink-300 to-amber-300 rounded-full flex items-center justify-center">
                <div className="w-6 h-6 bg-white rounded-full"></div>
              </div>
              <span className="text-xl font-semibold">Rise & Shine Transformational Coaching</span>
            </div>
            <p className="text-purple-200 mb-4">
              Empowering leaders to rise with confidence and compassion
            </p>
            <p className="text-purple-300 text-sm">
              © {new Date().getFullYear()} Rise & Shine Transformational Coaching. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default RiseAndShinePrototype;

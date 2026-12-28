import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Facebook, Instagram, MessageCircle } from 'lucide-react';
import { useApi } from '../api';
import { DEFAULT_CLUBS, type Club } from '../../shared/clubs';
import { useLanguage } from '../language';

const Contact = () => {
  const { t } = useLanguage();
  const clubs = useApi<Club[]>('clubs').data ?? DEFAULT_CLUBS;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    clubAffiliation: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    alert(t('Thank you for your message! We will get back to you soon.'));
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
      clubAffiliation: ''
    });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Office Address',
      details: [
        '123 Board Office Road',
        'Sri Jayewardenepura Kotte',
        'Colombo 10118, Sri Lanka'
      ]
    },
    {
      icon: Phone,
      title: 'Phone Numbers',
      details: [
        '+94 11 234 5678 (Main)',
        '+94 77 123 4567 (Sports)',
        '+94 77 234 5678 (Events)'
      ]
    },
    {
      icon: Mail,
      title: 'Email Addresses',
      details: [
        'info@rbyouthclubs.lk',
        'sports@rbyouthclubs.lk',
        'events@rbyouthclubs.lk'
      ]
    },
    {
      icon: Clock,
      title: 'Office Hours',
      details: [
        'Monday - Friday: 8:00 AM - 5:00 PM',
        'Saturday: 8:00 AM - 12:00 PM',
        'Sunday: Closed'
      ]
    }
  ];

  const boardMembers = [
    {
      name: 'Mr. Kamal Perera',
      position: 'Chairman',
      phone: '+94 77 111 2222',
      email: 'chairman@rbyouthclubs.lk'
    },
    {
      name: 'Ms. Nimalka Silva',
      position: 'Secretary',
      phone: '+94 77 333 4444',
      email: 'secretary@rbyouthclubs.lk'
    },
    {
      name: 'Mr. Roshan Fernando',
      position: 'Sports Coordinator',
      phone: '+94 77 555 6666',
      email: 'sports@rbyouthclubs.lk'
    },
    {
      name: 'Ms. Sanduni Wickramasinghe',
      position: 'Events Manager',
      phone: '+94 77 777 8888',
      email: 'events@rbyouthclubs.lk'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{t('Contact Us')}</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {t('Get in touch with us for questions, support, or to learn more about our youth programs')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-6">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <div key={index} className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 bg-brand-600 rounded-full flex items-center justify-center">
                      <Icon className="text-white" size={20} />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">{t(info.title)}</h3>
                  </div>
                  <div className="space-y-2">
                    {info.details.map((detail, detailIndex) => (
                      <p key={detailIndex} className="text-gray-600">{t(detail)}</p>
                    ))}
                  </div>
                </div>
              );
            })}

            {/* Social Media */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('Follow Us')}</h3>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-brand-600 rounded-full flex items-center justify-center text-white hover:bg-brand-700 transition-colors">
                  <Facebook size={20} />
                </a>
                <a href="#" className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center text-white hover:bg-pink-700 transition-colors">
                  <Instagram size={20} />
                </a>
                <a href="#" className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center text-white hover:bg-green-700 transition-colors">
                  <MessageCircle size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">{t('Send us a Message')}</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      {t('Full Name *')}
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                      placeholder={t('Your full name')}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      {t('Email Address *')}
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      {t('Phone Number')}
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                      placeholder="+94 77 123 4567"
                    />
                  </div>
                  <div>
                    <label htmlFor="clubAffiliation" className="block text-sm font-medium text-gray-700 mb-2">
                      {t('Club Affiliation')}
                    </label>
                    <select
                      id="clubAffiliation"
                      name="clubAffiliation"
                      value={formData.clubAffiliation}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                    >
                      <option value="">{t('Select your club (optional)')}</option>
                      {clubs.map((club) => (
                        <option key={club.id} value={club.id}>{club.name}</option>
                      ))}
                      <option value="other">{t('Other')}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    {t('Subject *')}
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                    placeholder={t('Brief description of your inquiry')}
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    {t('Message *')}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent resize-none"
                    placeholder={t('Please provide details about your inquiry...')}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand-600 text-white py-3 px-6 rounded-lg hover:bg-brand-700 transition-colors font-semibold flex items-center justify-center space-x-2"
                >
                  <Send size={18} />
                  <span>{t('Send Message')}</span>
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Board Members */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">{t('Board Members')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {boardMembers.map((member, index) => (
              <div key={index} className="text-center p-4 border border-gray-200 rounded-lg">
                <div className="w-16 h-16 bg-gradient-to-br from-brand-600 to-brand-700 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-lg">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-sm text-brand-600 font-medium mb-3">{t(member.position)}</p>
                <div className="space-y-1 text-sm text-gray-600">
                  <div className="flex items-center justify-center space-x-1">
                    <Phone size={12} />
                    <span>{member.phone}</span>
                  </div>
                  <div className="flex items-center justify-center space-x-1">
                    <Mail size={12} />
                    <span className="break-all">{member.email}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-12 bg-white rounded-lg shadow-md overflow-hidden">
          <div className="p-6 bg-gradient-to-r from-brand-600 to-brand-700 text-white">
            <h2 className="text-2xl font-bold">{t('Find Us')}</h2>
            <p className="text-brand-100 mt-2">{t('Visit our office in Sri Jayewardenepura Kotte')}</p>
          </div>
          <div className="h-64 bg-gray-200 flex items-center justify-center">
            <div className="text-center">
              <MapPin size={48} className="text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">{t('Interactive map integration coming soon')}</p>
              <p className="text-sm text-gray-500 mt-2">
                {t('123 Board Office Road, Sri Jayewardenepura Kotte')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
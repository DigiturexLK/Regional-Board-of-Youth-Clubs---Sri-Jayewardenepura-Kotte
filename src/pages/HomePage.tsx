import React from 'react';
import { Link } from 'react-router-dom';
import { Trophy, Users, Calendar, FileText, ArrowRight, Medal, Star, Target, Heart } from 'lucide-react';
import CountUp from '../components/CountUp';
import { DEFAULT_CLUBS } from '../../shared/clubs';
import { useLanguage } from '../language';

const HomePage = () => {
  const { t } = useLanguage();
  const quickLinks = [
    { to: '/leaderboard', label: 'Club Leaderboard', icon: Medal, color: 'bg-sun-500' },
    { to: '/results', label: 'Results', icon: Trophy, color: 'bg-green-500' },
    { to: '/events', label: 'Upcoming Events', icon: Calendar, color: 'bg-brand-500' },
    { to: '/clubs', label: 'Club Directory', icon: Users, color: 'bg-purple-500' },
    { to: '/announcements', label: 'Announcements', icon: FileText, color: 'bg-orange-500' },
  ];

  const recentAnnouncements = [
    {
      title: 'Youth Club Award Ceremony - October 2027',
      date: '2026-12-28',
      type: 'Events',
      urgent: false
    },
    {
      title: 'Annual Sports Meet - August 2027',
      date: '2026-12-23',
      type: 'Sports',
      urgent: false
    },
    {
      title: 'Leadership Building Camp - February 2027',
      date: '2026-12-20',
      type: 'Training',
      urgent: false
    }
  ];

  const stats = [
    { number: DEFAULT_CLUBS.length, label: 'Youth Clubs', icon: Users },
    { number: 400, suffix: '+', label: 'Active Members', icon: Star },
    { number: 15, label: 'Sports Categories', icon: Trophy },
    { number: 50, suffix: '+', label: 'Annual Events', icon: Calendar },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-navy-900 via-navy-800 to-brand-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
                {t('Empowering')}<br />
                <span className="text-sun-400">{t('Youth Communities')}</span>
              </h1>
              <p className="text-xl text-brand-100 mb-8 leading-relaxed">
                {t('Welcome to the Regional Board of Youth Clubs of Sri Jayewardenepura Kotte. Building stronger communities through youth engagement, sports, and leadership development.')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/clubs"
                  className="bg-sun-500 text-navy-900 px-8 py-4 rounded-lg font-semibold hover:bg-sun-400 transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <Users size={20} />
                  <span>{t('Explore Youth Clubs')}</span>
                </Link>
                <Link
                  to="/events"
                  className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-navy-900 transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <Calendar size={20} />
                  <span>{t('Upcoming Events')}</span>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-sun-400 to-sun-500 rounded-3xl p-8 transform rotate-3 shadow-2xl">
                <div className="bg-white rounded-2xl p-6 transform -rotate-3">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-navy-900 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Trophy className="text-sun-400" size={32} />
                    </div>
                    <h3 className="text-2xl font-bold text-navy-900 mb-2">{t('Annual Sports Meet 2027')}</h3>
                    <p className="text-gray-600 mb-4">{t('Join us for the biggest youth sports event of the year!')}</p>
                    <div className="text-sm text-brand-600 font-semibold">{t('August 2027')}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">{t('Quick Access')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {quickLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className="group bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-gray-100 hover:border-brand-200"
                >
                  <div className={`w-12 h-12 ${link.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
                    <Icon className="text-white" size={24} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{t(link.label)}</h3>
                  <div className="flex items-center text-brand-600 font-medium">
                    <span>{t('Access Now')}</span>
                    <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{t('Our Impact')}</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {t('Supporting youth development across Sri Jayewardenepura Kotte with comprehensive programs and activities')}
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-brand-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="text-white" size={28} />
                  </div>
                  <div className="text-3xl font-bold text-navy-900 mb-2"><CountUp value={stat.number} suffix={stat.suffix} /></div>
                  <div className="text-gray-600 font-medium">{t(stat.label)}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recent Announcements */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">{t('Latest Announcements')}</h2>
            <Link
              to="/announcements"
              className="text-brand-600 hover:text-brand-700 font-semibold flex items-center space-x-2"
            >
              <span>{t('View All')}</span>
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentAnnouncements.map((announcement, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow duration-200">
                <div className="flex items-center justify-between mb-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    announcement.type === 'Sports' ? 'bg-green-100 text-green-800' :
                    announcement.type === 'Training' ? 'bg-navy-100 text-navy-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {t(announcement.type)}
                  </span>
                  {announcement.urgent && (
                    <span className="px-2 py-1 bg-red-100 text-red-800 text-xs font-semibold rounded-full">
                      {t('Urgent')}
                    </span>
                  )}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{t(announcement.title)}</h3>
                <p className="text-sm text-gray-500">{announcement.date}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-gradient-to-r from-brand-600 to-brand-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4">{t('Our Mission')}</h3>
              <p className="text-brand-100">
                {t('To foster youth development through organized sports, educational programs, and community engagement initiatives.')}
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4">{t('Our Vision')}</h3>
              <p className="text-brand-100">
                {t('Creating empowered, skilled, and responsible youth leaders who contribute positively to society.')}
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4">{t('Our Values')}</h3>
              <p className="text-brand-100">
                {t('Integrity, teamwork, excellence, and inclusivity in all our programs and interactions.')}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
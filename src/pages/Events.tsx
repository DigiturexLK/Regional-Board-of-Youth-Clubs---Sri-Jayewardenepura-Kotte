import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Users, Plus, Filter, ChevronLeft, ChevronRight } from 'lucide-react';

const Events = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState('calendar'); // 'calendar' or 'list'
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Sports', 'Training', 'Meetings', 'Cultural', 'Social'];

  const events = [
    {
      id: 1,
      title: 'Annual Sports Meet 2027',
      category: 'Sports',
      date: '2027-01-20',
      time: '08:00',
      duration: '8 hours',
      venue: 'Municipal Sports Complex',
      description: 'The biggest inter-club sports competition of the year featuring all major sports categories.',
      maxParticipants: 500,
      registeredParticipants: 387,
      registrationDeadline: '2027-01-18',
      organizer: 'Regional Board',
      contactPhone: '+94 77 123 4567',
      registrationOpen: true
    },
    {
      id: 2,
      title: 'Youth Leadership Workshop',
      category: 'Training',
      date: '2027-01-25',
      time: '09:00',
      duration: '6 hours',
      venue: 'Community Center Hall A',
      description: 'Comprehensive leadership development program for youth club leaders and committee members.',
      maxParticipants: 50,
      registeredParticipants: 32,
      registrationDeadline: '2027-01-23',
      organizer: 'Training Committee',
      contactPhone: '+94 77 234 5678',
      registrationOpen: true
    },
    {
      id: 3,
      title: 'Monthly Board Meeting',
      category: 'Meetings',
      date: '2027-01-30',
      time: '18:00',
      duration: '2 hours',
      venue: 'Board Office Conference Room',
      description: 'Regular monthly meeting to discuss ongoing projects, budget updates, and new initiatives.',
      maxParticipants: 25,
      registeredParticipants: 18,
      registrationDeadline: '2027-01-28',
      organizer: 'Board Secretary',
      contactPhone: '+94 77 345 6789',
      registrationOpen: true
    },
    {
      id: 4,
      title: 'Inter-Club Cultural Festival',
      category: 'Cultural',
      date: '2027-02-05',
      time: '15:00',
      duration: '5 hours',
      venue: 'University Auditorium',
      description: 'A celebration of diverse cultures through music, dance, drama, and art exhibitions.',
      maxParticipants: 300,
      registeredParticipants: 156,
      registrationDeadline: '2027-02-03',
      organizer: 'Cultural Committee',
      contactPhone: '+94 77 456 7890',
      registrationOpen: true
    },
    {
      id: 5,
      title: 'Cricket Coaching Clinic',
      category: 'Sports',
      date: '2027-02-10',
      time: '14:00',
      duration: '4 hours',
      venue: 'Kotte Cricket Ground',
      description: 'Professional cricket coaching session with former national team players.',
      maxParticipants: 40,
      registeredParticipants: 28,
      registrationDeadline: '2027-02-08',
      organizer: 'Sports Committee',
      contactPhone: '+94 77 567 8901',
      registrationOpen: true
    },
    {
      id: 6,
      title: 'Community Clean-Up Drive',
      category: 'Social',
      date: '2027-02-15',
      time: '07:00',
      duration: '4 hours',
      venue: 'Various Locations',
      description: 'Community service project to clean and beautify public spaces in our region.',
      maxParticipants: 200,
      registeredParticipants: 89,
      registrationDeadline: '2027-02-13',
      organizer: 'Social Service Committee',
      contactPhone: '+94 77 678 9012',
      registrationOpen: true
    }
  ];

  const filteredEvents = events.filter(event => 
    selectedCategory === 'All' || event.category === selectedCategory
  );

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Sports': return 'bg-navy-100 text-navy-800 border-navy-200';
      case 'Training': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Meetings': return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'Cultural': return 'bg-pink-100 text-pink-800 border-pink-200';
      case 'Social': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getRegistrationStatus = (event: any) => {
    const percentage = (event.registeredParticipants / event.maxParticipants) * 100;
    if (percentage >= 90) return { color: 'text-red-600', status: 'Almost Full' };
    if (percentage >= 70) return { color: 'text-yellow-600', status: 'Filling Fast' };
    return { color: 'text-green-600', status: 'Available' };
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Events Calendar</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover and register for workshops, competitions, meetings, and community events
          </p>
        </div>

        {/* Controls */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4">
              <Filter size={20} className="text-gray-500" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setViewMode('list')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  viewMode === 'list' ? 'bg-brand-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                List View
              </button>
              <button
                onClick={() => setViewMode('calendar')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  viewMode === 'calendar' ? 'bg-brand-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Calendar View
              </button>
            </div>
          </div>
        </div>

        {/* Events Display */}
        {viewMode === 'list' ? (
          <div className="space-y-6">
            {filteredEvents.map(event => {
              const registrationStatus = getRegistrationStatus(event);
              return (
                <div key={event.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200">
                  <div className="p-6">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-3">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getCategoryColor(event.category)}`}>
                            {event.category}
                          </span>
                          <span className={`text-sm font-medium ${registrationStatus.color}`}>
                            {registrationStatus.status}
                          </span>
                        </div>
                        
                        <h2 className="text-2xl font-bold text-gray-900 mb-3">{event.title}</h2>
                        <p className="text-gray-600 mb-4 leading-relaxed">{event.description}</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div className="flex items-center space-x-3">
                            <Calendar size={18} className="text-brand-600" />
                            <span className="text-gray-700">{event.date}</span>
                          </div>
                          <div className="flex items-center space-x-3">
                            <Clock size={18} className="text-brand-600" />
                            <span className="text-gray-700">{event.time} ({event.duration})</span>
                          </div>
                          <div className="flex items-center space-x-3">
                            <MapPin size={18} className="text-brand-600" />
                            <span className="text-gray-700">{event.venue}</span>
                          </div>
                          <div className="flex items-center space-x-3">
                            <Users size={18} className="text-brand-600" />
                            <span className="text-gray-700">
                              {event.registeredParticipants}/{event.maxParticipants} registered
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="text-sm text-gray-600">
                            <span className="font-medium">Registration deadline:</span> {event.registrationDeadline}
                          </div>
                          <div className="text-sm text-gray-600">
                            <span className="font-medium">Contact:</span> {event.contactPhone}
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 lg:mt-0 lg:ml-6 flex-shrink-0">
                        <div className="bg-gray-50 rounded-lg p-4 w-full lg:w-64">
                          <div className="mb-4">
                            <div className="flex justify-between text-sm text-gray-600 mb-2">
                              <span>Registration Progress</span>
                              <span>{Math.round((event.registeredParticipants / event.maxParticipants) * 100)}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-brand-600 h-2 rounded-full transition-all duration-300"
                                style={{ width: `${(event.registeredParticipants / event.maxParticipants) * 100}%` }}
                              ></div>
                            </div>
                          </div>
                          
                          {event.registrationOpen ? (
                            <button className="w-full bg-brand-600 text-white py-3 px-4 rounded-lg hover:bg-brand-700 transition-colors font-semibold flex items-center justify-center space-x-2">
                              <Plus size={18} />
                              <span>Register Now</span>
                            </button>
                          ) : (
                            <button disabled className="w-full bg-gray-400 text-white py-3 px-4 rounded-lg cursor-not-allowed font-semibold">
                              Registration Closed
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-center py-12">
              <Calendar size={48} className="text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">Calendar View</h3>
              <p className="text-gray-500">Interactive calendar view coming soon</p>
            </div>
          </div>
        )}

        {filteredEvents.length === 0 && (
          <div className="text-center py-12">
            <Calendar size={48} className="text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No events found</h3>
            <p className="text-gray-500">Try adjusting your filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Events;
import React, { useState } from 'react';
import { Search, MapPin, Phone, Mail, Users, Trophy, Calendar } from 'lucide-react';

const ClubsDirectory = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedActivity, setSelectedActivity] = useState('All');

  const activities = ['All', 'Cricket', 'Football', 'Volleyball', 'Basketball', 'Athletics', 'Swimming'];

  const clubs = [
    {
      id: 1,
      name: 'Kotte Sports Club',
      location: 'Kotte Central',
      members: 85,
      activities: ['Cricket', 'Football', 'Volleyball'],
      achievements: 12,
      contact: {
        phone: '+94 77 123 4567',
        email: 'kottesports@gmail.com'
      },
      established: 2018,
      description: 'A vibrant youth club focused on developing cricket and football talent in the Kotte area.'
    },
    {
      id: 2,
      name: 'Jayewardenepura Athletic Club',
      location: 'Jayewardenepura',
      members: 72,
      activities: ['Athletics', 'Swimming', 'Basketball'],
      achievements: 8,
      contact: {
        phone: '+94 77 234 5678',
        email: 'jayathletic@gmail.com'
      },
      established: 2019,
      description: 'Specializing in track and field events, swimming, and basketball training for youth.'
    },
    {
      id: 3,
      name: 'Unity Youth Center',
      location: 'Thalawathugoda',
      members: 94,
      activities: ['Football', 'Basketball', 'Volleyball'],
      achievements: 15,
      contact: {
        phone: '+94 77 345 6789',
        email: 'unityyouth@gmail.com'
      },
      established: 2017,
      description: 'A community-focused club promoting teamwork and leadership through various sports.'
    },
    {
      id: 4,
      name: 'Future Champions Club',
      location: 'Battaramulla',
      members: 68,
      activities: ['Cricket', 'Athletics', 'Swimming'],
      achievements: 10,
      contact: {
        phone: '+94 77 456 7890',
        email: 'futurechamps@gmail.com'
      },
      established: 2020,
      description: 'Developing young talent in cricket, athletics, and swimming with professional coaching.'
    },
    {
      id: 5,
      name: 'Panadura Youth FC',
      location: 'Panadura',
      members: 56,
      activities: ['Football', 'Volleyball'],
      achievements: 6,
      contact: {
        phone: '+94 77 567 8901',
        email: 'panadurafc@gmail.com'
      },
      established: 2021,
      description: 'Football-focused club with strong community engagement and youth development programs.'
    },
    {
      id: 6,
      name: 'Victoria Sports Academy',
      location: 'Nugegoda',
      members: 103,
      activities: ['Cricket', 'Football', 'Basketball', 'Volleyball'],
      achievements: 18,
      contact: {
        phone: '+94 77 678 9012',
        email: 'victoria@gmail.com'
      },
      established: 2016,
      description: 'One of the largest youth clubs with comprehensive sports programs and facilities.'
    }
  ];

  const filteredClubs = clubs.filter(club => {
    const matchesSearch = club.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         club.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesActivity = selectedActivity === 'All' || club.activities.includes(selectedActivity);
    return matchesSearch && matchesActivity;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Youth Clubs Directory</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover and connect with youth clubs across Sri Jayewardenepura Kotte region
          </p>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search clubs by name or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <select
              value={selectedActivity}
              onChange={(e) => setSelectedActivity(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {activities.map(activity => (
                <option key={activity} value={activity}>{activity}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-3">
              <Users className="text-white" size={24} />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{clubs.length}</div>
            <div className="text-gray-600">Total Clubs</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
              <Users className="text-white" size={24} />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {clubs.reduce((sum, club) => sum + club.members, 0)}
            </div>
            <div className="text-gray-600">Active Members</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-3">
              <Trophy className="text-white" size={24} />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {clubs.reduce((sum, club) => sum + club.achievements, 0)}
            </div>
            <div className="text-gray-600">Total Achievements</div>
          </div>
        </div>

        {/* Clubs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredClubs.map(club => (
            <div key={club.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 overflow-hidden">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-900">{club.name}</h3>
                  <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded-full">
                    Est. {club.established}
                  </span>
                </div>
                
                <p className="text-gray-600 mb-4">{club.description}</p>
                
                <div className="space-y-3 mb-4">
                  <div className="flex items-center space-x-2">
                    <MapPin size={16} className="text-gray-400" />
                    <span className="text-sm text-gray-600">{club.location}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users size={16} className="text-gray-400" />
                    <span className="text-sm text-gray-600">{club.members} Members</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Trophy size={16} className="text-gray-400" />
                    <span className="text-sm text-gray-600">{club.achievements} Achievements</span>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-sm font-medium text-gray-700 mb-2">Activities:</p>
                  <div className="flex flex-wrap gap-2">
                    {club.activities.map(activity => (
                      <span
                        key={activity}
                        className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full"
                      >
                        {activity}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t pt-4">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Phone size={14} className="text-gray-400" />
                      <span className="text-sm text-gray-600">{club.contact.phone}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Mail size={14} className="text-gray-400" />
                      <span className="text-sm text-gray-600">{club.contact.email}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredClubs.length === 0 && (
          <div className="text-center py-12">
            <Users size={48} className="text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No clubs found</h3>
            <p className="text-gray-500">Try adjusting your search criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClubsDirectory;
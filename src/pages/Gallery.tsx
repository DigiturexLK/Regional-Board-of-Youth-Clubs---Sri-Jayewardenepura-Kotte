import React, { useState } from 'react';
import { Image, Play, Calendar, Users, Eye, Download } from 'lucide-react';

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedMedia, setSelectedMedia] = useState<any>(null);

  const categories = ['All', 'Sports Events', 'Training Sessions', 'Cultural Events', 'Community Service', 'Meetings'];

  const mediaItems = [
    {
      id: 1,
      title: 'Annual Sports Meet 2024 Highlights',
      category: 'Sports Events',
      type: 'image',
      date: '2024-12-15',
      views: 1250,
      thumbnail: 'https://images.pexels.com/photos/209969/pexels-photo-209969.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Action shots from our biggest sports event of the year featuring athletics, cricket, and football competitions.'
    },
    {
      id: 2,
      title: 'Youth Leadership Workshop',
      category: 'Training Sessions',
      type: 'image',
      date: '2024-12-10',
      views: 890,
      thumbnail: 'https://images.pexels.com/photos/1181533/pexels-photo-1181533.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Participants engaging in leadership development activities and team building exercises.'
    },
    {
      id: 3,
      title: 'Cricket Championship Final',
      category: 'Sports Events',
      type: 'video',
      date: '2024-12-05',
      views: 2100,
      thumbnail: 'https://images.pexels.com/photos/163452/basketball-dunk-blue-game-163452.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Complete coverage of the thrilling cricket championship final match.'
    },
    {
      id: 4,
      title: 'Cultural Festival Performances',
      category: 'Cultural Events',
      type: 'image',
      date: '2024-11-28',
      views: 1560,
      thumbnail: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Beautiful cultural performances showcasing the diverse talents of our youth clubs.'
    },
    {
      id: 5,
      title: 'Community Clean-Up Drive',
      category: 'Community Service',
      type: 'image',
      date: '2024-11-20',
      views: 750,
      thumbnail: 'https://images.pexels.com/photos/2990644/pexels-photo-2990644.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Youth volunteers working together to clean and beautify community spaces.'
    },
    {
      id: 6,
      title: 'Football Training Session',
      category: 'Training Sessions',
      type: 'video',
      date: '2024-11-15',
      views: 980,
      thumbnail: 'https://images.pexels.com/photos/114296/pexels-photo-114296.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Professional football coaching session with youth players.'
    },
    {
      id: 7,
      title: 'Board Meeting December 2024',
      category: 'Meetings',
      type: 'image',
      date: '2024-11-10',
      views: 450,
      thumbnail: 'https://images.pexels.com/photos/1181396/pexels-photo-1181396.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Monthly board meeting discussing future plans and policy updates.'
    },
    {
      id: 8,
      title: 'Swimming Competition Highlights',
      category: 'Sports Events',
      type: 'image',
      date: '2024-11-05',
      views: 1120,
      thumbnail: 'https://images.pexels.com/photos/863988/pexels-photo-863988.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Inter-club swimming competition with record-breaking performances.'
    }
  ];

  const filteredMedia = mediaItems.filter(item => 
    selectedCategory === 'All' || item.category === selectedCategory
  );

  const openModal = (item: any) => {
    setSelectedMedia(item);
  };

  const closeModal = () => {
    setSelectedMedia(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Media Gallery</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore photos and videos from our events, training sessions, and community activities
          </p>
        </div>

        {/* Filter Controls */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex flex-wrap gap-3">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  selectedCategory === category
                    ? 'bg-brand-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="w-12 h-12 bg-brand-500 rounded-full flex items-center justify-center mx-auto mb-3">
              <Image className="text-white" size={24} />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {mediaItems.filter(item => item.type === 'image').length}
            </div>
            <div className="text-gray-600">Photos</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-3">
              <Play className="text-white" size={24} />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {mediaItems.filter(item => item.type === 'video').length}
            </div>
            <div className="text-gray-600">Videos</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
              <Eye className="text-white" size={24} />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {mediaItems.reduce((sum, item) => sum + item.views, 0).toLocaleString()}
            </div>
            <div className="text-gray-600">Total Views</div>
          </div>
        </div>

        {/* Media Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMedia.map(item => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 overflow-hidden cursor-pointer"
              onClick={() => openModal(item)}
            >
              <div className="relative">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-full h-48 object-cover"
                />
                {item.type === 'video' && (
                  <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white bg-opacity-90 rounded-full flex items-center justify-center">
                      <Play className="text-brand-600 ml-1" size={24} />
                    </div>
                  </div>
                )}
                <div className="absolute top-3 left-3">
                  <span className="bg-brand-600 text-white text-xs px-2 py-1 rounded-full">
                    {item.type === 'video' ? 'Video' : 'Photo'}
                  </span>
                </div>
              </div>
              
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{item.title}</h3>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">{item.description}</p>
                
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Calendar size={14} />
                    <span>{item.date}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Eye size={14} />
                    <span>{item.views.toLocaleString()} views</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredMedia.length === 0 && (
          <div className="text-center py-12">
            <Image size={48} className="text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No media found</h3>
            <p className="text-gray-500">Try selecting a different category</p>
          </div>
        )}

        {/* Modal */}
        {selectedMedia && (
          <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex justify-between items-center">
                <h2 className="text-xl font-bold text-gray-900">{selectedMedia.title}</h2>
                <button
                  onClick={closeModal}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>
              
              <div className="p-6">
                <div className="mb-4">
                  <img
                    src={selectedMedia.thumbnail}
                    alt={selectedMedia.title}
                    className="w-full h-64 md:h-96 object-cover rounded-lg"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
                    <p className="text-gray-600">{selectedMedia.description}</p>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Calendar size={16} className="text-gray-400" />
                      <span className="text-gray-600">{selectedMedia.date}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Eye size={16} className="text-gray-400" />
                      <span className="text-gray-600">{selectedMedia.views.toLocaleString()} views</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users size={16} className="text-gray-400" />
                      <span className="text-gray-600">{selectedMedia.category}</span>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 flex justify-center">
                  <button className="bg-brand-600 text-white px-6 py-3 rounded-lg hover:bg-brand-700 transition-colors flex items-center space-x-2">
                    <Download size={18} />
                    <span>Download</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;
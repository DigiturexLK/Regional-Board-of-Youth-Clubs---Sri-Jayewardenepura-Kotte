import React, { useState } from 'react';
import { Award, FileText, Calendar, Download, AlertCircle, Info, Star, Filter } from 'lucide-react';
import { AWARDS } from '../awards';

interface Announcement {
  id: number;
  title: string;
  category: string;
  priority: string;
  date: string;
  summary: string;
  content: string;
  awards?: string[];
  hasAttachment: boolean;
  attachmentName?: string;
  views?: number;
}

const Announcements = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPriority, setSelectedPriority] = useState('All');

  const categories = ['All', 'Sports', 'Training', 'Funding', 'Policies', 'Events', 'Minutes'];
  const priorities = ['All', 'Urgent', 'Important', 'Normal'];

  const announcements: Announcement[] = [
    {
      id: 7,
      title: 'Youth Club Award Ceremony - December 2027',
      category: 'Events',
      priority: 'Important',
      date: '2026-12-28',
      summary: 'The yearly award ceremony for the youth clubs of Sri Jayewardenepura Kotte, organized by the Regional Board, will be held in the second week of December 2027.',
      content: 'The ceremony follows the end of the youth club competition on 30 November 2027. The exact date and place will be announced later.',
      awards: AWARDS,
      hasAttachment: false
    },
    {
      id: 1,
      title: 'Annual Sports Meet 2027 - Registration Open',
      category: 'Sports',
      priority: 'Urgent',
      date: '2026-12-23',
      summary: 'Registration is now open for the Annual Inter-Club Sports Meet 2027. All clubs must submit their participant lists by January 18th.',
      content: 'The Annual Sports Meet will feature competitions in Cricket, Football, Volleyball, Basketball, Athletics, and Swimming. Each club can register up to 15 participants per sport category.',
      hasAttachment: true,
      attachmentName: 'sports-meet-2027-registration.pdf',
      views: 245
    },
    {
      id: 2,
      title: 'Youth Leadership Workshop - January 2027',
      category: 'Training',
      priority: 'Important',
      date: '2026-12-20',
      summary: 'A comprehensive leadership development workshop for youth club leaders and committee members.',
      content: 'This 3-day workshop will cover leadership skills, project management, team building, and communication techniques specifically designed for youth club environments.',
      hasAttachment: true,
      attachmentName: 'leadership-workshop-details.pdf',
      views: 186
    },
    {
      id: 3,
      title: 'Monthly Board Meeting Minutes - December 2026',
      category: 'Minutes',
      priority: 'Normal',
      date: '2026-12-18',
      summary: 'Minutes from the December 2026 board meeting covering budget approvals, new club applications, and upcoming events.',
      content: 'Key decisions include approval of budget for sports equipment, acceptance of two new youth clubs, and scheduling of training programs for 2027.',
      hasAttachment: true,
      attachmentName: 'board-minutes-dec-2026.pdf',
      views: 98
    },
    {
      id: 4,
      title: 'Equipment Grant Application Deadline Extended',
      category: 'Funding',
      priority: 'Important',
      date: '2026-12-16',
      summary: 'The deadline for sports equipment grant applications has been extended to February 15th, 2027.',
      content: 'Clubs can apply for grants up to LKR 100,000 for purchasing sports equipment. Application forms are available on the website.',
      hasAttachment: true,
      attachmentName: 'equipment-grant-application.pdf',
      views: 156
    },
    {
      id: 5,
      title: 'New Safety Protocols for Sports Activities',
      category: 'Policies',
      priority: 'Urgent',
      date: '2026-12-13',
      summary: 'Updated safety protocols and guidelines for all sports activities effective immediately.',
      content: 'All clubs must ensure proper safety equipment is available and first aid trained personnel are present during activities.',
      hasAttachment: true,
      attachmentName: 'safety-protocols-2027.pdf',
      views: 289
    },
    {
      id: 6,
      title: 'Inter-Club Cultural Festival Planning Meeting',
      category: 'Events',
      priority: 'Normal',
      date: '2026-12-11',
      summary: 'Planning meeting for the upcoming Inter-Club Cultural Festival scheduled for February 2027.',
      content: 'Club representatives are invited to attend the planning meeting on January 20th to discuss event categories and participation.',
      hasAttachment: false,
      views: 124
    }
  ];

  const filteredAnnouncements = announcements.filter(announcement => {
    const matchesCategory = selectedCategory === 'All' || announcement.category === selectedCategory;
    const matchesPriority = selectedPriority === 'All' || announcement.priority === selectedPriority;
    return matchesCategory && matchesPriority;
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Urgent': return 'bg-red-100 text-red-800 border-red-200';
      case 'Important': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Normal': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Sports': return 'bg-navy-100 text-navy-800';
      case 'Training': return 'bg-purple-100 text-purple-800';
      case 'Funding': return 'bg-green-100 text-green-800';
      case 'Policies': return 'bg-orange-100 text-orange-800';
      case 'Events': return 'bg-pink-100 text-pink-800';
      case 'Minutes': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Official Announcements</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Stay updated with the latest memos, circulars, and important notices from the board
          </p>
        </div>

        {/* Filter Controls */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <Filter size={20} className="text-gray-500" />
            <h3 className="text-lg font-semibold text-gray-900">Filter Announcements</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
              <select
                value={selectedPriority}
                onChange={(e) => setSelectedPriority(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              >
                {priorities.map(priority => (
                  <option key={priority} value={priority}>{priority}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Announcements List */}
        <div className="space-y-6">
          {filteredAnnouncements.map(announcement => (
            <div key={announcement.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200">
              {/* Header */}
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(announcement.category)}`}>
                        {announcement.category}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getPriorityColor(announcement.priority)}`}>
                        {announcement.priority === 'Urgent' && <AlertCircle size={12} className="inline mr-1" />}
                        {announcement.priority === 'Important' && <Star size={12} className="inline mr-1" />}
                        {announcement.priority === 'Normal' && <Info size={12} className="inline mr-1" />}
                        {announcement.priority}
                      </span>
                      <div className="flex items-center space-x-1 text-sm text-gray-500">
                        <Calendar size={14} />
                        <span>{announcement.date}</span>
                      </div>
                    </div>
                    <h2 className="text-xl font-bold text-gray-900 mb-2">{announcement.title}</h2>
                    <p className="text-gray-600">{announcement.summary}</p>
                  </div>
                  <div className="text-right ml-4">
                    {announcement.views !== undefined && (
                      <div className="text-sm text-gray-500 mb-2">{announcement.views} views</div>
                    )}
                    {announcement.hasAttachment && (
                      <button className="flex items-center space-x-2 text-brand-600 hover:text-brand-700 transition-colors">
                        <Download size={16} />
                        <span className="text-sm">Download</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-gray-700 leading-relaxed">{announcement.content}</p>

                {announcement.awards && (
                  <div className="mt-4">
                    <h3 className="font-semibold text-gray-900 mb-3">Awards</h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {announcement.awards.map((award) => (
                        <li key={award} className="flex items-start gap-2 text-gray-700">
                          <Award size={18} className="text-yellow-500 mt-0.5 flex-shrink-0" aria-hidden="true" />
                          {award}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 text-sm text-gray-500">This list of awards may change before the ceremony.</p>
                  </div>
                )}
                
                {announcement.hasAttachment && (
                  <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center space-x-3 min-w-0">
                        <FileText size={20} className="text-brand-600 flex-shrink-0" />
                        <div className="min-w-0">
                          <p className="font-medium text-gray-900 break-words">{announcement.attachmentName}</p>
                          <p className="text-sm text-gray-600">PDF Document</p>
                        </div>
                      </div>
                      <button className="bg-brand-600 text-white px-4 py-2 rounded-lg hover:bg-brand-700 transition-colors flex items-center space-x-2">
                        <Download size={16} />
                        <span>Download</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {filteredAnnouncements.length === 0 && (
          <div className="text-center py-12">
            <FileText size={48} className="text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No announcements found</h3>
            <p className="text-gray-500">Try adjusting your filter criteria</p>
          </div>
        )}

        {/* Archive Notice */}
        <div className="mt-12 bg-brand-50 border border-navy-200 rounded-lg p-6">
          <div className="flex items-center space-x-3">
            <Info className="text-brand-600" size={24} />
            <div>
              <h3 className="font-semibold text-navy-900">Looking for older announcements?</h3>
              <p className="text-brand-700 mt-1">
                Archives of past announcements are available. Contact the board office for access to historical documents.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Announcements;
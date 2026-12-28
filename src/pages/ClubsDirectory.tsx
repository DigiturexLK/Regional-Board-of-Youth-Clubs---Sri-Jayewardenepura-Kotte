import React, { useState } from 'react';
import { Search, MapPin, Users } from 'lucide-react';
import AboutYouthClubs from '../components/AboutYouthClubs';
import WinnerStars from '../components/WinnerStars';
import { useApi } from '../api';
import { MEET_WINS } from '../../shared/annualMeet';
import { DEFAULT_CLUBS, type Club } from '../../shared/clubs';
import { useLanguage } from '../language';

const ClubsDirectory = () => {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  // Until the saved names arrive, or if they can't, show the default list.
  const clubs = useApi<Club[]>('clubs').data ?? DEFAULT_CLUBS;

  const filteredClubs = clubs.filter(club => {
    const term = searchTerm.trim().toLowerCase();
    return club.name.toLowerCase().includes(term) || club.location.toLowerCase().includes(term);
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{t('Youth Clubs Directory')}</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {t('The {n} youth clubs of Sri Jayewardenepura Kotte, one in each area', { n: clubs.length })}
          </p>
          <a href="#about-youth-clubs" className="inline-block mt-4 font-semibold text-brand-600 hover:underline">
            {t('How youth clubs work and how to join')}
          </a>
        </div>

        {/* Search */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="text"
              aria-label={t('Search clubs')}
              placeholder={t('Search by club, area or area number...')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Clubs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredClubs.map(club => (
            <div
              key={club.id}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 p-6 flex items-center gap-4"
            >
              {club.logo && (
                <img src={club.logo} alt="" width={64} height={64} className="w-16 h-16 flex-shrink-0 rounded-lg" />
              )}
              <div className="relative flex-1 min-w-0">
                <div className="flex items-center gap-1 mb-2">
                  <h3 className="text-xl font-bold text-gray-900">{club.name}</h3>
                  <WinnerStars years={MEET_WINS.filter((win) => win.clubId === club.id).map((win) => win.year)} />
                </div>
                <p className="flex items-center gap-2 text-sm text-gray-600">
                  <MapPin size={16} className="text-gray-400 flex-shrink-0" aria-hidden="true" />
                  {club.location}
                </p>
              </div>
            </div>
          ))}
        </div>

        {filteredClubs.length === 0 && (
          <div className="text-center py-12">
            <Users size={48} className="text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">{t('No clubs found')}</h3>
            <p className="text-gray-500">{t('Try adjusting your search criteria')}</p>
          </div>
        )}

        <AboutYouthClubs />
      </div>
    </div>
  );
};

export default ClubsDirectory;
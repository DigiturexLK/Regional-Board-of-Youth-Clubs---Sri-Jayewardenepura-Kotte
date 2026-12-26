import React, { useState } from 'react';
import { Trophy, Medal, Calendar, TrendingUp, Users, Target } from 'lucide-react';

const SportsResults = () => {
  const [selectedSport, setSelectedSport] = useState('All');
  const [selectedTimeframe, setSelectedTimeframe] = useState('current');

  const sports = ['All', 'Cricket', 'Football', 'Volleyball', 'Basketball', 'Athletics', 'Swimming'];

  const currentRankings = [
    { rank: 1, club: 'Victoria Sports Academy', points: 485, change: '+5' },
    { rank: 2, club: 'Unity Youth Center', points: 462, change: '+2' },
    { rank: 3, club: 'Kotte Sports Club', points: 441, change: '-1' },
    { rank: 4, club: 'Jayewardenepura Athletic Club', points: 398, change: '+3' },
    { rank: 5, club: 'Future Champions Club', points: 375, change: '-2' },
    { rank: 6, club: 'Panadura Youth FC', points: 329, change: '0' },
  ];

  const recentResults = [
    {
      date: '2026-12-22',
      sport: 'Cricket',
      match: 'Victoria Sports Academy vs Kotte Sports Club',
      result: 'Victoria Sports Academy won by 45 runs',
      points: { victoria: '+15', kotte: '+5' }
    },
    {
      date: '2026-12-21',
      sport: 'Football',
      match: 'Unity Youth Center vs Future Champions Club',
      result: 'Unity Youth Center won 3-1',
      points: { unity: '+12', future: '+3' }
    },
    {
      date: '2026-12-20',
      sport: 'Volleyball',
      match: 'Jayewardenepura Athletic vs Panadura Youth FC',
      result: 'Jayewardenepura Athletic won 3-0',
      points: { jaye: '+10', panadura: '+2' }
    },
    {
      date: '2026-12-19',
      sport: 'Basketball',
      match: 'Kotte Sports Club vs Unity Youth Center',
      result: 'Unity Youth Center won 78-65',
      points: { unity: '+8', kotte: '+4' }
    }
  ];

  const upcomingMatches = [
    {
      date: '2027-01-16',
      time: '15:00',
      sport: 'Cricket',
      match: 'Future Champions Club vs Victoria Sports Academy',
      venue: 'Kotte Cricket Ground'
    },
    {
      date: '2027-01-17',
      time: '16:30',
      sport: 'Football',
      match: 'Panadura Youth FC vs Jayewardenepura Athletic Club',
      venue: 'Municipal Football Field'
    },
    {
      date: '2027-01-18',
      time: '14:00',
      sport: 'Volleyball',
      match: 'Kotte Sports Club vs Unity Youth Center',
      venue: 'Community Sports Center'
    }
  ];

  const sportsStats = [
    { sport: 'Cricket', matches: 28, clubs: 6, icon: Target },
    { sport: 'Football', matches: 24, clubs: 5, icon: Target },
    { sport: 'Volleyball', matches: 32, clubs: 6, icon: Target },
    { sport: 'Basketball', matches: 20, clubs: 4, icon: Target },
    { sport: 'Athletics', matches: 12, clubs: 4, icon: Target },
    { sport: 'Swimming', matches: 8, clubs: 3, icon: Target },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Sports Results & Rankings</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Live scores, points table, and match results from inter-club competitions
          </p>
        </div>

        {/* Filter Controls */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <select
              value={selectedSport}
              onChange={(e) => setSelectedSport(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            >
              {sports.map(sport => (
                <option key={sport} value={sport}>{sport === 'All' ? 'All Sports' : sport}</option>
              ))}
            </select>
            <select
              value={selectedTimeframe}
              onChange={(e) => setSelectedTimeframe(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            >
              <option value="current">Current Season</option>
              <option value="previous">Previous Season</option>
              <option value="all">All Time</option>
            </select>
          </div>
        </div>

        {/* Current Rankings */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="bg-gradient-to-r from-brand-600 to-brand-700 text-white p-6">
                <div className="flex items-center space-x-3">
                  <Trophy size={24} />
                  <h2 className="text-2xl font-bold">Overall Rankings</h2>
                </div>
                <p className="text-brand-100 mt-2">Current season standings</p>
              </div>
              <div className="p-0">
                {currentRankings.map((club, index) => (
                  <div key={club.rank} className={`flex items-center justify-between p-4 border-b border-gray-100 ${index < 3 ? 'bg-gradient-to-r from-yellow-50 to-yellow-100' : ''}`}>
                    <div className="flex items-center space-x-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                        index === 0 ? 'bg-yellow-500' :
                        index === 1 ? 'bg-gray-400' :
                        index === 2 ? 'bg-orange-500' :
                        'bg-brand-500'
                      }`}>
                        {club.rank}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{club.club}</h3>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-gray-600">{club.points} points</span>
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            club.change.includes('+') ? 'bg-green-100 text-green-800' :
                            club.change.includes('-') ? 'bg-red-100 text-red-800' :
                            'bg-gray-100 text-gray-600'
                          }`}>
                            {club.change === '0' ? 'No change' : club.change}
                          </span>
                        </div>
                      </div>
                    </div>
                    {index < 3 && (
                      <Medal className={`${
                        index === 0 ? 'text-yellow-500' :
                        index === 1 ? 'text-gray-400' :
                        'text-orange-500'
                      }`} size={24} />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {/* Sports Statistics */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                <TrendingUp size={20} />
                <span>Sports Statistics</span>
              </h3>
              <div className="space-y-3">
                {sportsStats.map((stat) => (
                  <div key={stat.sport} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <div className="font-medium text-gray-900">{stat.sport}</div>
                      <div className="text-sm text-gray-600">{stat.clubs} clubs participating</div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-brand-600">{stat.matches}</div>
                      <div className="text-xs text-gray-500">matches played</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Recent Results & Upcoming Matches */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Results */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="bg-green-600 text-white p-4">
              <h2 className="text-xl font-bold flex items-center space-x-2">
                <Medal size={20} />
                <span>Recent Results</span>
              </h2>
            </div>
            <div className="p-0">
              {recentResults.map((result, index) => (
                <div key={index} className="p-4 border-b border-gray-100 last:border-b-0">
                  <div className="flex items-center justify-between mb-2">
                    <span className="bg-navy-100 text-navy-800 text-xs font-semibold px-2 py-1 rounded-full">
                      {result.sport}
                    </span>
                    <span className="text-sm text-gray-500">{result.date}</span>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-1">{result.match}</h4>
                  <p className="text-sm text-green-600 font-medium">{result.result}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Matches */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="bg-orange-600 text-white p-4">
              <h2 className="text-xl font-bold flex items-center space-x-2">
                <Calendar size={20} />
                <span>Upcoming Matches</span>
              </h2>
            </div>
            <div className="p-0">
              {upcomingMatches.map((match, index) => (
                <div key={index} className="p-4 border-b border-gray-100 last:border-b-0">
                  <div className="flex items-center justify-between mb-2">
                    <span className="bg-purple-100 text-purple-800 text-xs font-semibold px-2 py-1 rounded-full">
                      {match.sport}
                    </span>
                    <div className="text-sm text-gray-500">
                      {match.date} at {match.time}
                    </div>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-1">{match.match}</h4>
                  <p className="text-sm text-gray-600">{match.venue}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SportsResults;
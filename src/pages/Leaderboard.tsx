import { Trophy, Medal, ScrollText } from 'lucide-react';
import { useApi } from '../api';
import type { Leaderboard as LeaderboardData } from '../../shared/leaderboard';
import { describeRules, formatDate } from '../../shared/rules';

const medalColors: Record<number, string> = {
  1: 'bg-yellow-500',
  2: 'bg-gray-400',
  3: 'bg-orange-500',
};

function statusText({ status, rules, winners }: LeaderboardData): string {
  if (status === 'upcoming') return `The competition starts on ${formatDate(rules.seasonStart)}.`;
  if (status === 'running') {
    return `The best youth club in Kotte will be decided after ${formatDate(rules.seasonEnd)}.`;
  }
  if (winners.length === 0) return 'The competition has ended.';
  return winners.length === 1
    ? `${winners[0]} is the best youth club in Kotte!`
    : `The competition ended in a tie between ${winners.join(' and ')}.`;
}

const Leaderboard = () => {
  const { data, error } = useApi<LeaderboardData>('leaderboard');

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Youth Club Leaderboard</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Clubs earn marks for the events they organize and take part in for the youth of Kotte
          </p>
        </div>

        {error && (
          <p role="alert" className="bg-red-50 text-red-800 rounded-lg p-4 mb-8 text-center">
            The leaderboard could not be loaded. {error}
          </p>
        )}
        {!data && !error && <p className="text-center text-gray-600">Loading the leaderboard…</p>}

        {data && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2 bg-white rounded-lg shadow-md overflow-hidden">
              <div className="bg-gradient-to-r from-brand-600 to-brand-700 text-white p-6">
                <div className="flex items-center space-x-3">
                  <Trophy size={24} />
                  <h2 className="text-2xl font-bold">Standings</h2>
                </div>
                <p className="text-brand-100 mt-2">{statusText(data)}</p>
              </div>
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-sm text-gray-600">
                  <tr>
                    <th scope="col" className="px-2 sm:px-4 py-3 font-medium">Rank</th>
                    <th scope="col" className="px-2 py-3 font-medium">Club</th>
                    <th scope="col" className="px-2 py-3 font-medium text-right">Events</th>
                    <th scope="col" className="px-2 sm:px-4 py-3 font-medium text-right">Marks</th>
                  </tr>
                </thead>
                <tbody>
                  {data.standings.map((club) => {
                    const medal = club.marks > 0 ? medalColors[club.rank] : undefined;
                    return (
                      <tr key={club.clubId} className={`border-t border-gray-100 ${medal ? 'bg-yellow-50' : ''}`}>
                        <td className="px-2 sm:px-4 py-3">
                          <span
                            className={`inline-flex w-8 h-8 rounded-full items-center justify-center font-bold ${
                              medal ? `${medal} text-white` : 'bg-gray-100 text-gray-700'
                            }`}
                          >
                            {club.marks > 0 ? club.rank : '–'}
                          </span>
                        </td>
                        <td className="px-2 py-3">
                          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                            {club.logo && (
                              <img src={club.logo} alt="" width={40} height={40} className="w-10 h-10 flex-shrink-0 rounded-lg" />
                            )}
                            <div>
                              <div className="font-semibold text-gray-900 text-sm sm:text-base [overflow-wrap:anywhere]">{club.name}</div>
                              <div className="text-xs sm:text-sm text-gray-600">{club.location}</div>
                            </div>
                          </div>
                          {club.overLimit > 0 && (
                            <div className="text-xs text-gray-500">
                              {club.overLimit} more over the monthly limit
                            </div>
                          )}
                        </td>
                        <td className="px-2 py-3 text-right text-gray-700">{club.events}</td>
                        <td className="px-2 sm:px-4 py-3 text-right text-lg font-bold text-navy-900">{club.marks}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                <ScrollText size={20} />
                <span>Rules</span>
              </h2>
              <ul className="space-y-3">
                {describeRules(data.rules).map((rule) => (
                  <li key={rule} className="flex items-start space-x-2 text-gray-700">
                    <Medal size={16} className="text-yellow-500 mt-1 flex-shrink-0" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Leaderboard;

import { Fragment, useState } from 'react';
import { ChevronDown, Trophy, Medal, ScrollText } from 'lucide-react';
import { useApi } from '../api';
import type { Leaderboard as LeaderboardData, MarkEntry } from '../../shared/leaderboard';
import { describeRules, fill, formatDate } from '../../shared/rules';
import { useLanguage } from '../language';

const medalColors: Record<number, string> = {
  1: 'bg-yellow-500',
  2: 'bg-gray-400',
  3: 'bg-orange-500',
};

function statusText({ status, rules, winners }: LeaderboardData, t: typeof fill): string {
  if (status === 'upcoming') return t('The competition starts on {date}.', { date: formatDate(rules.seasonStart, t) });
  if (status === 'running') {
    return t('The best youth club in Kotte will be decided after {date}.', { date: formatDate(rules.seasonEnd, t) });
  }
  if (winners.length === 0) return t('The competition has ended.');
  return winners.length === 1
    ? t('{club} is the best youth club in Kotte!', { club: winners[0] })
    : t('The competition ended in a tie between {clubs}.', { clubs: winners.join(t(' and ')) });
}

function roleText({ role, members }: MarkEntry, t: typeof fill): string {
  if (role === 'organized') return t('Organized the event');
  if (role === 'tookPart') return t('Took part in a public event');
  return members === 1 ? t('1 member took part') : t('{n} members took part', { n: members });
}

const Leaderboard = () => {
  const { t } = useLanguage();
  const { data, error } = useApi<LeaderboardData>('leaderboard');
  const [openClub, setOpenClub] = useState('');

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{t('Youth Club Leaderboard')}</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {t('Clubs earn marks for the events they organize and take part in for the youth of Kotte')}
          </p>
        </div>

        {error && (
          <p role="alert" className="bg-red-50 text-red-800 rounded-lg p-4 mb-8 text-center">
            {t('The leaderboard could not be loaded.')} {error}
          </p>
        )}
        {!data && !error && <p className="text-center text-gray-600">{t('Loading the leaderboard…')}</p>}

        {data && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2 bg-white rounded-lg shadow-md overflow-hidden">
              <div className="bg-gradient-to-r from-brand-600 to-brand-700 text-white p-6">
                <div className="flex items-center space-x-3">
                  <Trophy size={24} />
                  <h2 className="text-2xl font-bold">{t('Standings')}</h2>
                </div>
                <p className="text-brand-100 mt-2">{statusText(data, t)}</p>
              </div>
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-sm text-gray-600">
                  <tr>
                    <th scope="col" className="px-2 sm:px-4 py-3 font-medium">{t('Rank')}</th>
                    <th scope="col" className="px-2 py-3 font-medium">{t('Club')}</th>
                    <th scope="col" className="px-2 py-3 font-medium text-right">{t('Events')}</th>
                    <th scope="col" className="px-2 sm:px-4 py-3 font-medium text-right">{t('Marks')}</th>
                  </tr>
                </thead>
                <tbody>
                  {data.standings.map((club) => {
                    const medal = club.marks > 0 ? medalColors[club.rank] : undefined;
                    const open = openClub === club.clubId;
                    return (
                      <Fragment key={club.clubId}>
                        <tr className={`border-t border-gray-100 ${medal ? 'bg-yellow-50' : ''}`}>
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
                                {club.entries.length > 0 && (
                                  <button
                                    type="button"
                                    aria-expanded={open}
                                    aria-label={t('Reasons for the marks of {club}', { club: club.name })}
                                    onClick={() => setOpenClub(open ? '' : club.clubId)}
                                    className="mt-1 inline-flex items-center gap-1 py-1 text-sm font-medium text-brand-700 hover:underline"
                                  >
                                    {t('Reasons')}
                                    <ChevronDown size={16} aria-hidden="true" className={open ? 'rotate-180' : ''} />
                                  </button>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="px-2 py-3 text-right text-gray-700">{club.events}</td>
                          <td className="px-2 sm:px-4 py-3 text-right text-lg font-bold text-navy-900">{club.marks}</td>
                        </tr>
                        {open && (
                          <tr className={medal ? 'bg-yellow-50' : ''}>
                            <td colSpan={4} className="px-2 sm:px-4 pb-4">
                              <ul className="bg-white border border-gray-200 rounded-lg divide-y divide-gray-100">
                                {club.entries.map((entry) => (
                                  <li key={entry.eventId} className="flex items-start justify-between gap-4 p-3">
                                    <div>
                                      <p className="text-gray-900 [overflow-wrap:anywhere]">{t(entry.reason)}</p>
                                      <p className="text-sm text-gray-600">{roleText(entry, t)}</p>
                                    </div>
                                    <span className="font-bold text-navy-900">+{entry.marks}</span>
                                  </li>
                                ))}
                              </ul>
                            </td>
                          </tr>
                        )}
                      </Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                <ScrollText size={20} />
                <span>{t('Rules')}</span>
              </h2>
              <ul className="space-y-3">
                {describeRules(data.rules, t).map((rule) => (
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

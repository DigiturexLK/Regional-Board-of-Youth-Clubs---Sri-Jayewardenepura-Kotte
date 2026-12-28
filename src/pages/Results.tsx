import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Calendar, Medal, TrendingUp, Trophy } from 'lucide-react';
import { useApi } from '../api';
import { DEFAULT_CLUBS, type Club } from '../../shared/clubs';
import { RULES } from '../../shared/rules';
import {
  CULTURAL_RESULTS,
  CULTURAL_UPCOMING,
  FIRST_CLUBS,
  RECENT_RESULTS,
  UPCOMING_MATCHES,
  type Match,
  type MatchResult,
  type UpcomingMatch,
} from '../sportsMatches';
import { useLanguage } from '../language';

const SPORTS = ['Cricket', 'Football', 'Volleyball', 'Basketball', 'Athletics', 'Swimming'];
const CULTURAL = ['Dancing', 'Singing', 'Debating'];

const selectClass =
  'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent';

/** The club's logo, or its first letter if it has none. */
const ClubBadge = ({ club }: { club?: Club }) =>
  club?.logo ? (
    <img src={club.logo} alt="" width={40} height={40} className="w-10 h-10 flex-shrink-0 rounded-lg" />
  ) : (
    <span
      aria-hidden="true"
      className="w-10 h-10 flex-shrink-0 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center"
    >
      {club?.name.charAt(0)}
    </span>
  );

/** Two clubs facing each other. A result also marks the winner. */
const MatchRow = ({ match, clubs }: { match: MatchResult | UpcomingMatch; clubs: Club[] }) => {
  const { t } = useLanguage();
  const clubOf = (id: string) => clubs.find((club) => club.id === id);
  const winnerId = 'winnerId' in match ? match.winnerId : undefined;

  const side = (id: string) => (
    <div
      className={`flex flex-col items-center text-center gap-2 rounded-lg p-3 min-w-0 ${
        id === winnerId ? 'bg-yellow-50 ring-1 ring-yellow-300' : 'bg-gray-50'
      }`}
    >
      <ClubBadge club={clubOf(id)} />
      <span className="text-sm font-semibold text-gray-900 [overflow-wrap:anywhere]">{clubOf(id)?.name}</span>
      {id === winnerId && (
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-yellow-800">
          <Trophy size={14} aria-hidden="true" />
          {t('Winner')}
        </span>
      )}
    </div>
  );

  return (
    <li className="p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="flex items-center gap-2 text-xs font-semibold">
          <span className="bg-navy-100 text-navy-800 px-2 py-1 rounded-full">{t(match.sport)}</span>
          {match.sample && (
            <span className="bg-yellow-100 text-yellow-800 border border-yellow-300 px-2 py-0.5 rounded-full">{t('(Sample)')}</span>
          )}
        </span>
        <span className="text-sm text-gray-500">
          {'time' in match ? t('{date} at {time}', { date: match.date, time: match.time }) : match.date}
        </span>
      </div>
      <div className="grid grid-cols-[1fr_auto_1fr] items-stretch gap-2 mb-2">
        {side(match.clubIds[0])}
        <span className="self-center text-sm font-bold text-gray-500">{t('vs')}</span>
        {side(match.clubIds[1])}
      </div>
      {'winnerId' in match ? (
        <p className="text-sm text-green-700 font-medium text-center">
          {t('{club} won {score}', { club: clubOf(match.winnerId)?.name ?? '', score: t(match.score) })}
        </p>
      ) : (
        <p className="text-sm text-gray-600 text-center">{t(match.venue)}</p>
      )}
    </li>
  );
};

interface CompetitionProps {
  clubs: Club[];
  contests: string[];
  results: MatchResult[];
  upcoming: UpcomingMatch[];
  /** Texts that differ between sports and culture, already translated. */
  labels: { filter: string; all: string; statistics: string; upcoming: string };
}

const Competition = ({ clubs, contests, results, upcoming, labels }: CompetitionProps) => {
  const { t } = useLanguage();
  const [contest, setContest] = useState('All');
  const [season, setSeason] = useState('current');
  const [showAll, setShowAll] = useState(false);

  const inSeason = ({ date }: Match) =>
    season === 'all' || (season === 'current' ? date >= RULES.seasonStart : date < RULES.seasonStart);
  const isShown = (match: Match) => inSeason(match) && (contest === 'All' || match.sport === contest);
  const shownResults = results.filter(isShown);
  const shownUpcoming = upcoming.filter(isShown);

  return (
    <>
      {/* Filters */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
        <select aria-label={labels.filter} value={contest} onChange={(e) => setContest(e.target.value)} className={selectClass}>
          <option value="All">{labels.all}</option>
          {contests.map((name) => <option key={name} value={name}>{t(name)}</option>)}
        </select>
        <select aria-label={t('Season')} value={season} onChange={(e) => setSeason(e.target.value)} className={selectClass}>
          <option value="current">{t('Current Season')}</option>
          <option value="previous">{t('Previous Season')}</option>
          <option value="all">{t('All Time')}</option>
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8 items-start">
        {/* Rankings. All level: there are no places until the first real results. */}
        <section className="lg:col-span-2 bg-white rounded-lg shadow-md overflow-hidden">
          <div className="bg-gradient-to-r from-brand-600 to-brand-700 text-white p-6">
            <div className="flex items-center space-x-3">
              <Trophy size={24} aria-hidden="true" />
              <h2 className="text-2xl font-bold">
                {contest === 'All' ? t('Overall Rankings') : t('{sport} Rankings', { sport: t(contest) })}
              </h2>
            </div>
            <p className="text-brand-100 mt-2">{t('All clubs are level until the first real results.')}</p>
          </div>
          <ul className="divide-y divide-gray-100">
            {(showAll ? clubs : clubs.slice(0, FIRST_CLUBS.length)).map((club) => (
              <li key={club.id} className="flex items-center justify-between gap-4 p-4">
                <div className="flex items-center gap-4 min-w-0">
                  <ClubBadge club={club} />
                  <div>
                    <h3 className="font-semibold text-gray-900">{club.name}</h3>
                    <p className="text-sm text-gray-600">{club.location}</p>
                  </div>
                </div>
                <span className="text-xs font-semibold bg-gray-100 text-gray-700 px-3 py-1 rounded-full whitespace-nowrap">
                  {t('Level')}
                </span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            aria-expanded={showAll}
            onClick={() => setShowAll(!showAll)}
            className="w-full border-t border-gray-100 p-3 text-sm font-semibold text-brand-600 hover:bg-gray-50"
          >
            {showAll ? t('Show fewer clubs') : t('Show all {n} clubs', { n: clubs.length })}
          </button>
        </section>

        {/* Statistics, counted from the matches below */}
        <section className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
            <TrendingUp size={20} aria-hidden="true" />
            <span>{labels.statistics}</span>
          </h2>
          <ul className="space-y-3">
            {contests.map((name) => {
              const count = (list: Match[]) => list.filter((match) => match.sport === name && inSeason(match)).length;
              return (
                <li key={name}>
                  <button
                    type="button"
                    aria-pressed={contest === name}
                    onClick={() => setContest(contest === name ? 'All' : name)}
                    className={`w-full flex items-center justify-between gap-2 p-3 rounded-lg text-left transition-colors ${
                      contest === name ? 'bg-brand-50 ring-2 ring-brand-500' : 'bg-gray-50 hover:bg-gray-100'
                    }`}
                  >
                    <span className="font-medium text-gray-900">{t(name)}</span>
                    <span className="text-sm text-gray-600 text-right">
                      {t('{n} played', { n: count(results) })} · {t('{n} upcoming', { n: count(upcoming) })}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <section className="bg-white rounded-lg shadow-md overflow-hidden">
          <h2 className="bg-green-700 text-white text-xl font-bold p-4 flex items-center space-x-2">
            <Medal size={20} aria-hidden="true" />
            <span>{t('Recent Results')}</span>
          </h2>
          <ul className="divide-y divide-gray-100">
            {shownResults.map((match) => <MatchRow key={match.date + match.sport} match={match} clubs={clubs} />)}
          </ul>
          {shownResults.length === 0 && <p className="p-4 text-gray-600">{t('No results to show here yet.')}</p>}
        </section>

        <section className="bg-white rounded-lg shadow-md overflow-hidden">
          <h2 className="bg-orange-700 text-white text-xl font-bold p-4 flex items-center space-x-2">
            <Calendar size={20} aria-hidden="true" />
            <span>{labels.upcoming}</span>
          </h2>
          <ul className="divide-y divide-gray-100">
            {shownUpcoming.map((match) => <MatchRow key={match.date + match.sport} match={match} clubs={clubs} />)}
          </ul>
          {shownUpcoming.length === 0 && <p className="p-4 text-gray-600">{t('Nothing is planned here yet.')}</p>}
        </section>
      </div>
    </>
  );
};

const Results = () => {
  const { t } = useLanguage();
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') === 'cultural' ? 'cultural' : 'sports';
  // Until the saved names arrive, or if they can't, show the default list.
  const allClubs = useApi<Club[]>('clubs').data ?? DEFAULT_CLUBS;
  const clubs = [
    ...FIRST_CLUBS.flatMap((id) => allClubs.filter((club) => club.id === id)),
    ...allClubs.filter((club) => !FIRST_CLUBS.includes(club.id)),
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{t('Results')}</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {tab === 'sports'
              ? t('The competitions start in January 2027. Places and marks will appear here after that.')
              : t('All clubs are level for now. Places will appear here after the first cultural contests.')}
          </p>
        </div>

        <div className="flex justify-center gap-3 mb-8">
          {(['sports', 'cultural'] as const).map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={tab === name}
              onClick={() => setParams(name === 'sports' ? {} : { tab: name }, { replace: true })}
              className={`px-8 py-3 rounded-lg font-semibold transition-colors ${
                tab === name ? 'bg-brand-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {t(name === 'sports' ? 'Sports' : 'Cultural')}
            </button>
          ))}
        </div>

        {tab === 'sports' ? (
          <Competition
            key="sports"
            clubs={clubs}
            contests={SPORTS}
            results={RECENT_RESULTS}
            upcoming={UPCOMING_MATCHES}
            labels={{ filter: t('Sport'), all: t('All Sports'), statistics: t('Sports Statistics'), upcoming: t('Upcoming Matches') }}
          />
        ) : (
          <Competition
            key="cultural"
            clubs={clubs}
            contests={CULTURAL}
            results={CULTURAL_RESULTS}
            upcoming={CULTURAL_UPCOMING}
            labels={{ filter: t('Contest'), all: t('All Contests'), statistics: t('Cultural Statistics'), upcoming: t('Upcoming Events') }}
          />
        )}
      </div>
    </div>
  );
};

export default Results;

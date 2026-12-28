import { useState, type ReactNode } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Calendar, Flag, Trophy } from 'lucide-react';
import WinnerStars from '../components/WinnerStars';
import { useApi } from '../api';
import { MEET_WINS } from '../../shared/annualMeet';
import { DEFAULT_CLUBS, type Club } from '../../shared/clubs';
import { RECENT_RESULTS, UPCOMING_MATCHES } from '../sportsMatches';
import { useLanguage } from '../language';

const SPORTS = ['Cricket', 'Football', 'Volleyball', 'Basketball', 'Athletics', 'Swimming'];
const CULTURAL = ['Dancing', 'Singing', 'Debating'];
const CLUBS_SHOWN = 6;

/** The clubs in one sport or cultural contest, all level: there are no places until the first results. */
const ClubsCard = ({ title, clubs }: { title: string; clubs: Club[] }) => {
  const { t } = useLanguage();
  const [showAll, setShowAll] = useState(false);

  return (
    <section className="bg-white rounded-lg shadow-md overflow-hidden">
      <h2 className="bg-navy-900 text-white text-lg font-bold p-4">{t(title)}</h2>
      <ul className="divide-y divide-gray-100">
        {(showAll ? clubs : clubs.slice(0, CLUBS_SHOWN)).map((club) => (
          <li key={club.id} className="px-4 py-3">
            <div className="font-medium text-gray-900">{club.name}</div>
            <div className="text-sm text-gray-600">{club.location}</div>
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
        <span className="sr-only">: {t(title)}</span>
      </button>
    </section>
  );
};

const MatchRow = ({ sport, when, title, sample, children }: {
  sport: string;
  when: string;
  title: string;
  sample?: boolean;
  children: ReactNode;
}) => {
  const { t } = useLanguage();

  return (
    <li className="p-4">
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="flex items-center gap-2 text-xs font-semibold">
          <span className="bg-navy-100 text-navy-800 px-2 py-1 rounded-full">{t(sport)}</span>
          {sample && (
            <span className="bg-yellow-100 text-yellow-800 border border-yellow-300 px-2 py-0.5 rounded-full">{t('(Sample)')}</span>
          )}
        </span>
        <span className="text-sm text-gray-500">{when}</span>
      </div>
      <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
      {children}
    </li>
  );
};

const SportsTab = ({ clubs }: { clubs: Club[] }) => {
  const { t } = useLanguage();
  const [selectedSport, setSelectedSport] = useState('All');
  const winners = clubs.filter((club) => MEET_WINS.some((win) => win.clubId === club.id));
  const nameOf = (id: string) => clubs.find((club) => club.id === id)?.name ?? '';
  const isShown = ({ sport }: { sport: string }) => selectedSport === 'All' || sport === selectedSport;
  const results = RECENT_RESULTS.filter(isShown);
  const upcoming = UPCOMING_MATCHES.filter(isShown);
  const shownSports = selectedSport === 'All' ? SPORTS : [selectedSport];

  return (
    <>
      {/* Annual meet winners */}
      <section className="bg-white rounded-lg shadow-md mb-8">
        <div className="bg-gradient-to-r from-brand-600 to-brand-700 text-white p-6 rounded-t-lg flex items-center space-x-3">
          <Trophy size={24} aria-hidden="true" />
          <h2 className="text-2xl font-bold">{t('Annual Youth Club Meet: Overall Winners')}</h2>
        </div>
        <div className="flex flex-wrap justify-center gap-12 px-4 py-8">
          {winners.map((club) => (
            <div key={club.id} className="text-center">
              <WinnerStars years={MEET_WINS.filter((win) => win.clubId === club.id).map((win) => win.year)} />
              {club.logo && (
                <img src={club.logo} alt="" width={112} height={112} className="w-28 h-28 mx-auto mt-2 rounded-lg" />
              )}
              <h3 className="text-xl font-bold text-gray-900 mt-4">{club.name}</h3>
              <p className="text-sm text-gray-600">{club.location}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Clubs in each sport */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <select
          aria-label={t('Sport')}
          value={selectedSport}
          onChange={(e) => setSelectedSport(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent"
        >
          <option value="All">{t('All Sports')}</option>
          {SPORTS.map((sport) => <option key={sport} value={sport}>{t(sport)}</option>)}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
        {shownSports.map((sport) => (
          <ClubsCard key={sport} title={sport} clubs={clubs} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8 items-start">
        <section className="bg-white rounded-lg shadow-md overflow-hidden">
          <h2 className="bg-green-700 text-white text-xl font-bold p-4 flex items-center space-x-2">
            <Flag size={20} aria-hidden="true" />
            <span>{t('Recent Results')}</span>
          </h2>
          <ul className="divide-y divide-gray-100">
            {results.map((match) => (
              <MatchRow
                key={match.date + match.sport}
                sport={match.sport}
                when={match.date}
                title={t('{a} vs {b}', { a: nameOf(match.clubIds[0]), b: nameOf(match.clubIds[1]) })}
                sample={match.sample}
              >
                <p className="text-sm text-green-700 font-medium">{t('{club} won {score}', { club: nameOf(match.winnerId), score: t(match.score) })}</p>
              </MatchRow>
            ))}
          </ul>
          {results.length === 0 && <p className="p-4 text-gray-600">{t('No results in {sport} yet.', { sport: t(selectedSport) })}</p>}
        </section>

        <section className="bg-white rounded-lg shadow-md overflow-hidden">
          <h2 className="bg-orange-700 text-white text-xl font-bold p-4 flex items-center space-x-2">
            <Calendar size={20} aria-hidden="true" />
            <span>{t('Upcoming Matches')}</span>
          </h2>
          <ul className="divide-y divide-gray-100">
            {upcoming.map((match) => (
              <MatchRow
                key={match.date + match.sport}
                sport={match.sport}
                when={t('{date} at {time}', { date: match.date, time: match.time })}
                title={t('{a} vs {b}', { a: nameOf(match.clubIds[0]), b: nameOf(match.clubIds[1]) })}
                sample={match.sample}
              >
                <p className="text-sm text-gray-600">{t(match.venue)}</p>
              </MatchRow>
            ))}
          </ul>
          {upcoming.length === 0 && <p className="p-4 text-gray-600">{t('No {sport} matches planned yet.', { sport: t(selectedSport) })}</p>}
        </section>
      </div>
    </>
  );
};

const CulturalTab = ({ clubs }: { clubs: Club[] }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
    {CULTURAL.map((contest) => (
      <ClubsCard key={contest} title={contest} clubs={clubs} />
    ))}
  </div>
);

const Results = () => {
  const { t } = useLanguage();
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') === 'cultural' ? 'cultural' : 'sports';
  // Until the saved names arrive, or if they can't, show the default list.
  const clubs = useApi<Club[]>('clubs').data ?? DEFAULT_CLUBS;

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

        {tab === 'sports' ? <SportsTab clubs={clubs} /> : <CulturalTab clubs={clubs} />}
      </div>
    </div>
  );
};

export default Results;

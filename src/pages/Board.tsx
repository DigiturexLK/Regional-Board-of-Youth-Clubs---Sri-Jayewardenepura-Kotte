import { UserRound } from 'lucide-react';
import { useApi } from '../api';
import { BOARD } from '../board';
import { DEFAULT_CLUBS, type Club } from '../../shared/clubs';
import { useLanguage } from '../language';

const Board = () => {
  const { t } = useLanguage();
  const clubs = useApi<Club[]>('clubs').data ?? DEFAULT_CLUBS;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{t('Our Regional Board')}</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {t('The people who lead the youth clubs of Sri Jayewardenepura Kotte')}
          </p>
        </div>

        {BOARD.map(({ title, members }) => (
          <section key={title} className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-6">{t(title)}</h2>
            <ul className="flex flex-wrap justify-center gap-3 sm:gap-6">
              {members.map(({ position, name, club: clubId, note, photo }) => {
                // Five cards share one row on a computer.
                const five = members.length === 5;
                const club = clubs.find(({ id }) => id === clubId);
                return (
                  <li
                    key={name}
                    className={`w-[calc(50%-0.375rem)] sm:w-56 ${five ? 'lg:w-[calc((100%-6.1rem)/5)]' : 'lg:w-64'} flex flex-col bg-white rounded-lg shadow-md overflow-hidden`}
                  >
                    {photo ? (
                      <img
                        src={`/board/${photo}.jpg`}
                        alt=""
                        width={480}
                        height={480}
                        loading="lazy"
                        className="w-full aspect-square object-cover bg-gray-200"
                      />
                    ) : (
                      <div className="w-full aspect-square bg-navy-900 flex items-center justify-center">
                        <UserRound className="w-1/2 h-1/2 text-navy-200" strokeWidth={1.25} aria-hidden="true" />
                      </div>
                    )}
                    <div className="h-1.5 bg-brand-600 border-b-2 border-sun-500" />
                    <div className="flex-1 flex flex-col p-3 sm:p-4">
                      <p className="text-xs sm:text-sm font-semibold text-brand-600 mb-1">{t(position)}</p>
                      <h3 className={`text-xs min-[360px]:text-sm sm:text-lg ${five ? 'lg:text-base xl:text-lg' : ''} font-bold text-gray-900 leading-snug mb-3`}>{name}</h3>
                      <p className="mt-auto flex items-center gap-2 text-xs sm:text-sm text-gray-600">
                        {club?.logo && (
                          <img src={club.logo} alt="" width={28} height={28} className="w-7 h-7 flex-shrink-0 rounded-full" />
                        )}
                        {club ? club.name : note && t(note)}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
};

export default Board;

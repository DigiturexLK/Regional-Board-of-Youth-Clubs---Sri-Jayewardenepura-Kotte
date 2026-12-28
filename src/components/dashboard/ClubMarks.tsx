import type { MarkEntry, Standing } from '../../../shared/leaderboard';

function role({ role, members }: MarkEntry): string {
  if (role === 'organized') return 'Organized the event';
  if (role === 'tookPart') return 'Took part in a public event';
  return members === 1 ? '1 member took part' : `${members} members took part`;
}

const ClubMarks = ({ standings }: { standings: Standing[] }) => {
  const withMarks = standings.filter((club) => club.marks > 0);
  const without = standings.filter((club) => club.marks === 0);

  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">Marks and reasons</h3>
      <p className="text-gray-600 mb-6">
        Only board members see this page. Visitors see each club's place and marks. To add or remove marks, use the Events
        tab.
      </p>

      <div className="space-y-4">
        {withMarks.map((club) => (
          <section key={club.clubId} className="border border-gray-200 rounded-lg overflow-hidden">
            <div className="flex items-center justify-between gap-4 bg-gray-50 p-3">
              <div>
                <h4 className="font-semibold text-gray-900">
                  {club.rank}. {club.name}
                </h4>
                <p className="text-sm text-gray-600">
                  {club.location} · {club.events} {club.events === 1 ? 'event' : 'events'}
                </p>
              </div>
              <p className="text-lg font-bold text-navy-900 whitespace-nowrap">{club.marks} marks</p>
            </div>
            <ul className="divide-y divide-gray-100">
              {club.entries.map((entry) => (
                <li key={entry.eventId} className="flex items-start justify-between gap-4 p-3">
                  <div>
                    <p className="text-gray-900 [overflow-wrap:anywhere]">{entry.reason}</p>
                    <p className="text-sm text-gray-600">{role(entry)}</p>
                  </div>
                  <span className="font-bold text-navy-900">+{entry.marks}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      {without.length > 0 && (
        <p className="text-sm text-gray-600 mt-6">No marks yet: {without.map((club) => club.name).join(', ')}.</p>
      )}
    </div>
  );
};

export default ClubMarks;

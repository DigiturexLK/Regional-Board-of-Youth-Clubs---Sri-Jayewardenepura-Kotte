import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { api, errorMessage } from '../../api';
import type { Club } from '../../../shared/clubs';
import type { ClubEvent } from '../../../shared/leaderboard';
import { EVENT_CATEGORIES, RULES } from '../../../shared/rules';

const inputClass =
  'w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent';

const emptyForm = { title: '', date: '', category: EVENT_CATEGORIES[0] as string, clubIds: [] as string[] };

interface Props {
  clubs: Club[];
  events: ClubEvent[];
  onChanged: () => Promise<void>;
}

const ManageEvents = ({ clubs, events, onChanged }: Props) => {
  const [form, setForm] = useState(emptyForm);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const clubName = (id: string) => clubs.find((c) => c.id === id)?.name ?? id;

  const run = async (action: () => Promise<unknown>) => {
    setBusy(true);
    setError('');
    try {
      await action();
      await onChanged();
      return true;
    } catch (err) {
      setError(errorMessage(err));
      return false;
    } finally {
      setBusy(false);
    }
  };

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    if (await run(() => api('events', 'POST', form))) setForm(emptyForm);
  };

  const remove = (event: ClubEvent) => {
    if (window.confirm(`Delete "${event.title}"? Its marks will be removed.`)) {
      void run(() => api(`events?id=${encodeURIComponent(event.id)}`, 'DELETE'));
    }
  };

  const toggleClub = (id: string) =>
    setForm({
      ...form,
      clubIds: form.clubIds.includes(id) ? form.clubIds.filter((c) => c !== id) : [...form.clubIds, id],
    });

  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">Record a club event</h3>
      <p className="text-gray-600 mb-6">
        Each event gives its organizing club {RULES.marksPerEvent} marks on the leaderboard once its date has come.
      </p>

      <form onSubmit={add} className="bg-gray-50 rounded-lg p-4 mb-8 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <label className="text-sm font-medium text-gray-700">
            Event name
            <input
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              maxLength={120}
              required
              className={inputClass}
            />
          </label>
          <label className="text-sm font-medium text-gray-700">
            Date held
            <input
              type="date"
              value={form.date}
              min={RULES.seasonStart}
              max={RULES.seasonEnd}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              required
              className={inputClass}
            />
          </label>
          <label className="text-sm font-medium text-gray-700">
            Kind of event
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className={inputClass}
            >
              {EVENT_CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
        </div>
        <fieldset>
          <legend className="text-sm font-medium text-gray-700 mb-2">Organizing club (choose more than one for a joint event)</legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {clubs.map((club) => (
              <label key={club.id} className="flex items-center space-x-2 text-sm text-gray-700">
                <input
                  type="checkbox"
                  checked={form.clubIds.includes(club.id)}
                  onChange={() => toggleClub(club.id)}
                />
                <span>{club.name}</span>
              </label>
            ))}
          </div>
        </fieldset>
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        <button
          type="submit"
          disabled={busy || form.clubIds.length === 0}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-300"
        >
          Add event
        </button>
      </form>

      <h3 className="text-lg font-semibold text-gray-900 mb-4">Recorded events</h3>
      {events.length === 0 && <p className="text-gray-600">No events have been recorded yet.</p>}
      <div className="space-y-3">
        {events.map((event) => (
          <div key={event.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">{event.title}</p>
              <p className="text-sm text-gray-600">
                {event.date} · {event.category} · {event.clubIds.map(clubName).join(', ')}
              </p>
            </div>
            <button
              onClick={() => remove(event)}
              disabled={busy}
              aria-label={`Delete ${event.title}`}
              className="text-red-600 hover:text-red-800 p-2"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageEvents;

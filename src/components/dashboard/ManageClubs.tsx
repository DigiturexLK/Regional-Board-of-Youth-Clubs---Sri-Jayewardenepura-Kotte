import { useState } from 'react';
import { api, errorMessage } from '../../api';
import type { Club } from '../../../shared/clubs';

const inputClass =
  'w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent';

const ClubRow = ({ club, onSaved }: { club: Club; onSaved: () => Promise<void> }) => {
  const [name, setName] = useState(club.name);
  const [location, setLocation] = useState(club.location);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const changed = name !== club.name || location !== club.location;

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      await api(`clubs?id=${encodeURIComponent(club.id)}`, 'PATCH', { name, location });
      await onSaved();
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={save} className="p-3 bg-gray-50 rounded-lg">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] gap-3">
        <input
          aria-label={`Name of ${club.name}`}
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={120}
          required
          className={inputClass}
        />
        <input
          aria-label={`Location of ${club.name}`}
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          maxLength={120}
          required
          className={inputClass}
        />
        <button
          type="submit"
          disabled={!changed || saving}
          className="bg-brand-600 text-white px-4 py-2 rounded-lg hover:bg-brand-700 transition-colors disabled:bg-gray-300"
        >
          {saving ? 'Saving…' : 'Save'}
        </button>
      </div>
      {error && <p role="alert" className="text-sm text-red-700 mt-2">{error}</p>}
    </form>
  );
};

const ManageClubs = ({ clubs, onSaved }: { clubs: Club[]; onSaved: () => Promise<void> }) => (
  <div>
    <h3 className="text-lg font-semibold text-gray-900 mb-2">Club Management</h3>
    <p className="text-gray-600 mb-6">
      Names and locations here appear in the club directory and on the leaderboard.
    </p>
    <div className="space-y-3">
      {clubs.map((club) => (
        <ClubRow key={club.id} club={club} onSaved={onSaved} />
      ))}
    </div>
  </div>
);

export default ManageClubs;

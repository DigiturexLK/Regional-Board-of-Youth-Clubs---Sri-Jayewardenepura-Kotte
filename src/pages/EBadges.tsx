import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { api, errorMessage, useApi } from '../api';
import AnimatedBadge from '../components/AnimatedBadge';
import { MAX_NAME, MAX_ROLE, REGIONAL_BOARD, ROLES } from '../../shared/badges';
import { DEFAULT_CLUBS, type Club } from '../../shared/clubs';
import { useLanguage } from '../language';

const inputClass =
  'mt-1 w-full px-4 py-3 border border-gray-300 rounded-lg font-normal text-gray-900 focus:ring-2 focus:ring-brand-500 focus:border-transparent';
const labelClass = 'block text-sm font-semibold text-gray-700';

const emptyForm = { name: '', clubId: '', role: '', otherRole: '', email: '', consent: false };

const ClaimForm = () => {
  const { t } = useLanguage();
  const clubs = useApi<Club[]>('clubs').data ?? DEFAULT_CLUBS;
  const [form, setForm] = useState(emptyForm);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const set = (change: Partial<typeof emptyForm>) => setForm({ ...form, ...change });

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const { otherRole, ...claim } = form;
      await api('badges', 'POST', { ...claim, role: form.role === 'Other' ? otherRole : form.role });
      setForm(emptyForm);
      setSent(true);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  if (sent) {
    return (
      <div role="status" className="text-center py-8">
        <CheckCircle2 size={48} className="text-green-600 mx-auto mb-4" aria-hidden="true" />
        <p className="text-lg font-semibold text-gray-900">{t('Your claim has been sent.')}</p>
        <p className="text-gray-600 mt-2">{t('The Regional Board will check it and email you.')}</p>
        <button type="button" onClick={() => setSent(false)} className="mt-6 font-semibold text-brand-600 hover:text-brand-700">
          {t('Send another claim')}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={send} className="space-y-5">
      <label className={labelClass}>
        {t('Full name, as it should be printed')}
        <input value={form.name} onChange={(e) => set({ name: e.target.value })} maxLength={MAX_NAME} autoComplete="name" required className={inputClass} />
      </label>
      <label className={labelClass}>
        {t('Youth Club')}
        <select value={form.clubId} onChange={(e) => set({ clubId: e.target.value })} required className={inputClass}>
          <option value="">{t('Choose your club')}</option>
          {clubs.map((club) => <option key={club.id} value={club.id}>{club.name}</option>)}
          <option value={REGIONAL_BOARD}>{t('Regional Board')}</option>
        </select>
      </label>
      <label className={labelClass}>
        {t('Role')}
        <select value={form.role} onChange={(e) => set({ role: e.target.value })} required className={inputClass}>
          <option value="">{t('Choose your role')}</option>
          {ROLES.map((role) => <option key={role} value={role}>{t(role)}</option>)}
          <option value="Other">{t('Other')}</option>
        </select>
      </label>
      {form.role === 'Other' && (
        <label className={labelClass}>
          {t('Your role')}
          <input value={form.otherRole} onChange={(e) => set({ otherRole: e.target.value })} maxLength={MAX_ROLE} required className={inputClass} />
        </label>
      )}
      <label className={labelClass}>
        {t('Email address')}
        <input type="email" value={form.email} onChange={(e) => set({ email: e.target.value })} maxLength={254} autoComplete="email" required className={inputClass} />
      </label>
      <label className="flex items-start gap-3 text-sm text-gray-700">
        <input type="checkbox" checked={form.consent} onChange={(e) => set({ consent: e.target.checked })} required className="mt-0.5 w-5 h-5 flex-shrink-0 accent-brand-600" />
        {t('I agree that the Regional Board keeps these details to check my claim and send my badge and certificate.')}
      </label>
      {error && <p role="alert" className="text-sm text-red-700">{t(error)}</p>}
      <button
        type="submit"
        disabled={busy}
        className="w-full bg-brand-600 text-white py-3 px-4 rounded-lg hover:bg-brand-700 transition-colors font-semibold disabled:bg-gray-400"
      >
        {t(busy ? 'Sending…' : 'Send claim')}
      </button>
    </form>
  );
};

const EBadges = () => {
  const { t } = useLanguage();
  const status = useApi<{ open: boolean }>('badges');
  const steps = [
    t('Fill in the form with your name, club and role.'),
    t('The Regional Board checks your claim.'),
    t('Your e-badge and e-certificate arrive by email.'),
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{t('E-Badges')}</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {t('An e-badge and e-certificate for every youth club member and position holder')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div className="space-y-8">
            <section aria-label={t('E-Badge')} className="bg-white rounded-lg shadow-md p-6">
              <AnimatedBadge />
            </section>

            <section className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">{t('How to get yours')}</h2>
              <ol className="space-y-4">
                {steps.map((step, index) => (
                  <li key={step} className="flex items-center gap-4">
                    <span className="w-9 h-9 flex-shrink-0 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center">
                      {index + 1}
                    </span>
                    <span className="text-gray-700">{step}</span>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          <section className="bg-white rounded-lg shadow-md overflow-hidden">
            <h2 className="bg-gradient-to-r from-brand-600 to-brand-700 text-white text-2xl font-bold p-6">
              {t('Claim your e-badge')}
            </h2>
            <div className="p-6">
              {status.data?.open && <ClaimForm />}
              {status.data?.open === false && (
                <div className="text-center py-8">
                  <p className="text-xl font-bold text-gray-900">{t('Opening soon')}</p>
                  <p className="text-gray-600 mt-2">{t('You cannot send claims yet. Please come back later.')}</p>
                </div>
              )}
              {status.error && <p role="alert" className="text-red-700">{t(status.error)}</p>}
              {!status.data && !status.error && <p className="text-gray-600">{t('Loading…')}</p>}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default EBadges;

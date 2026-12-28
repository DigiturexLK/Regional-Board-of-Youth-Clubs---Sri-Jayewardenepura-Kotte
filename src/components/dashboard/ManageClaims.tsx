import { useState } from 'react';
import { Check, Download, Mail, Trash2, X } from 'lucide-react';
import { api, errorMessage } from '../../api';
import type { BadgeData } from '../../badges/art.js';
import { badgePng, certificatePdf, download } from '../../badges/files';
import { loadArt } from '../../badges/load';
import { BADGE_YEAR, REGIONAL_BOARD, SIGNERS, type Claim } from '../../../shared/badges';
import type { Club } from '../../../shared/clubs';
import { formatDate } from '../../../shared/rules';

const buttonClass =
  'inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold border transition-colors disabled:opacity-50';
const plain = `${buttonClass} border-gray-300 bg-white text-gray-800 hover:bg-gray-100`;

/** Opens the board's own email program with the message ready. The two files are attached by hand. */
const mailto = (claim: Claim) =>
  `mailto:${encodeURIComponent(claim.email)}?subject=${encodeURIComponent('Your youth club e-badge and e-certificate')}&body=${encodeURIComponent(
    `Dear ${claim.name},

Your claim has been approved. Your e-badge and e-certificate are attached to this email.

Certificate number: ${claim.number}

Regional Board of Youth Clubs
Sri Jayewardenepura Kotte`
  )}`;

interface Props {
  clubs: Club[];
  claims: Claim[];
  onChanged: () => Promise<void>;
}

const ManageClaims = ({ clubs, claims, onChanged }: Props) => {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const run = async (action: () => Promise<unknown>) => {
    setBusy(true);
    setError('');
    try {
      await action();
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };
  const update = (claim: Claim, action: 'approve' | 'reject' | 'sent') =>
    run(async () => {
      await api(`claims?id=${encodeURIComponent(claim.id)}`, 'PATCH', { action });
      await onChanged();
    });
  const remove = (claim: Claim) => {
    if (window.confirm(`Delete the claim from ${claim.name}? This cannot be undone.`)) {
      void run(async () => {
        await api(`claims?id=${encodeURIComponent(claim.id)}`, 'DELETE');
        await onChanged();
      });
    }
  };

  const clubName = (id: string) =>
    id === REGIONAL_BOARD ? 'Regional Board' : clubs.find((c) => c.id === id)?.name ?? '';
  const data = (claim: Claim): BadgeData => ({
    name: claim.name,
    club: clubName(claim.clubId),
    role: claim.role,
    year: String(BADGE_YEAR),
    no: claim.number ?? '',
    date: claim.issued ? formatDate(claim.issued) : '',
    sign1: SIGNERS[0],
    sign2: SIGNERS[1],
  });

  const saveBadge = (claim: Claim) =>
    run(async () => download(await badgePng((await loadArt()).badgeSVG(data(claim))), `${claim.name}-badge.png`));
  const saveCertificate = (claim: Claim) =>
    run(async () => download(await certificatePdf((await loadArt()).certSVG(data(claim))), `${claim.name}-certificate.pdf`));

  const card = (claim: Claim) => (
    <li key={claim.id} className="p-4 bg-gray-50 rounded-lg flex flex-wrap items-center justify-between gap-4">
      <div className="min-w-0">
        <p className="font-semibold text-gray-900 break-words">{claim.name}</p>
        <p className="text-sm text-gray-600">{claim.role} · {clubName(claim.clubId)}</p>
        <p className="text-sm text-gray-600 break-all">{claim.email}</p>
        <p className="text-sm text-gray-500">
          {[
            `Claimed ${claim.date}`,
            claim.number,
            claim.issued && `issued ${claim.issued}`,
            claim.sent && `sent ${claim.sent}`,
          ].filter(Boolean).join(' · ')}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {claim.status === 'pending' && (
          <>
            <button disabled={busy} onClick={() => void update(claim, 'approve')} className={`${buttonClass} border-green-700 bg-green-700 text-white hover:bg-green-800`}>
              <Check size={16} /> Approve
            </button>
            <button disabled={busy} onClick={() => void update(claim, 'reject')} className={plain}>
              <X size={16} /> Reject
            </button>
          </>
        )}
        {claim.status === 'approved' && (
          <>
            <button disabled={busy} onClick={() => void saveBadge(claim)} className={plain}>
              <Download size={16} /> Badge (PNG)
            </button>
            <button disabled={busy} onClick={() => void saveCertificate(claim)} className={plain}>
              <Download size={16} /> Certificate (PDF)
            </button>
            <a href={mailto(claim)} className={plain}>
              <Mail size={16} /> Open email
            </a>
            {!claim.sent && (
              <button disabled={busy} onClick={() => void update(claim, 'sent')} className={plain}>
                <Check size={16} /> Mark as sent
              </button>
            )}
          </>
        )}
        <button disabled={busy} onClick={() => remove(claim)} aria-label={`Delete the claim from ${claim.name}`} className="text-red-600 hover:text-red-800 p-2">
          <Trash2 size={18} />
        </button>
      </div>
    </li>
  );

  const groups = [
    { title: 'Waiting for approval', empty: 'No claims are waiting.', list: claims.filter((c) => c.status === 'pending') },
    { title: 'Approved, to be emailed', empty: 'Nothing is waiting to be emailed.', list: claims.filter((c) => c.status === 'approved' && !c.sent) },
    { title: 'Sent', empty: 'Nothing has been sent yet.', list: claims.filter((c) => c.sent) },
    { title: 'Rejected', empty: 'No claims have been rejected.', list: claims.filter((c) => c.status === 'rejected') },
  ];

  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">E-badge claims</h3>
      <p className="text-gray-600 mb-6">
        Only board members see this list. After you approve a claim, download the two files, open the email, attach them
        and send it. Then mark the claim as sent.
      </p>
      {error && <p role="alert" className="text-sm text-red-700 mb-4">{error}</p>}
      <div className="space-y-8">
        {groups.map(({ title, empty, list }) => (
          <section key={title}>
            <h4 className="font-semibold text-gray-900 mb-3">{title} ({list.length})</h4>
            {list.length === 0 ? <p className="text-gray-600">{empty}</p> : <ul className="space-y-3">{list.map(card)}</ul>}
          </section>
        ))}
      </div>
    </div>
  );
};

export default ManageClaims;

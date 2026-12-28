import { ArrowDown, CheckCircle } from 'lucide-react';
import { useLanguage } from '../language';

// Facts and figures here come from the NYSC youth club page (checked December 2026).
const SOURCE_URL = 'https://www.nysc.lk/page/view/youth-club';

const joinFacts = [
  {
    title: 'Who can join',
    text: 'Young people aged 15 to 29. Each club serves one Grama Niladhari Division.',
  },
  {
    title: 'Who runs a club',
    text: 'Members choose nine officials at a general meeting. The Youth Services Officer heads the team.',
  },
  {
    title: 'How to join or start one',
    text: 'Meet the Youth Services Officer at your Divisional Secretariat on a Wednesday.',
  },
];

const structure = [
  { name: 'Youth Clubs', count: '13,028' },
  { name: 'Regional Boards', count: '334', current: true },
  { name: 'District Boards', count: '26' },
  { name: 'National Board', count: '1' },
];

const benefits = [
  'Leadership training and personality development',
  'Youth exchange programmes in Sri Lanka and abroad',
  'The Youth Parliament',
  'The National Youth Sports Festival',
  'Art and talent competitions',
  'Guidance on job training',
];

const AboutYouthClubs = () => {
  const { t } = useLanguage();

  return (
    <section id="about-youth-clubs" className="mt-16 scroll-mt-20">
      <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">{t('How Youth Clubs Work')}</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {joinFacts.map(({ title, text }) => (
          <div key={title} className="bg-white rounded-lg shadow-md p-6 border-t-4 border-brand-500">
            <h3 className="text-lg font-bold text-gray-900 mb-2">{t(title)}</h3>
            <p className="text-gray-600">{t(text)}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">{t('From club to national level')}</h3>
          <ol>
            {structure.map(({ name, count, current }, i) => (
              <li key={name}>
                {i > 0 && <ArrowDown size={18} className="mx-auto my-1 text-gray-400" aria-hidden="true" />}
                <div
                  className={`flex justify-between gap-4 rounded-lg px-4 py-3 font-semibold ${
                    current ? 'bg-navy-900 text-white' : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  <span>{t(name)}</span>
                  <span>{count}</span>
                </div>
              </li>
            ))}
          </ol>
          <p className="text-gray-600 mt-4">
            {t('A Regional Board has 15 officials. Representatives of the clubs in the division elect it by secret ballot, and the Youth Services Officer is its secretary.')}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">{t('What members can take part in')}</h3>
          <ul className="space-y-3">
            {benefits.map(benefit => (
              <li key={benefit} className="flex items-start gap-3 text-gray-700">
                <CheckCircle size={20} className="text-brand-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
                {t(benefit)}
              </li>
            ))}
          </ul>
          <p className="text-gray-600 mt-6">
            {t('Members promise to act with unity, friendship, cooperation and development. National Youth Day is on 23 May.')}
          </p>
        </div>
      </div>

      <p className="text-sm text-gray-500 text-center mt-6">
        {t('Source:')}{' '}
        <a href={SOURCE_URL} target="_blank" rel="noreferrer" className="text-brand-600 hover:underline">
          {t('National Youth Services Council')}
        </a>
      </p>
    </section>
  );
};

export default AboutYouthClubs;

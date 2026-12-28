import { useState } from 'react';
import { ExternalLink, Feather, Headphones, Music, Palette, PenLine, Send } from 'lucide-react';
import { useApi } from '../api';
import type { Club } from '../../shared/clubs';
import { SEND_WORK_URL, type Post } from '../../shared/posts';
import { useLanguage } from '../language';

const TYPES = {
  'Blog post': { icon: PenLine, color: 'bg-navy-100 text-navy-800' },
  Poem: { icon: Feather, color: 'bg-purple-100 text-purple-800' },
  Art: { icon: Palette, color: 'bg-orange-100 text-orange-800' },
  Song: { icon: Music, color: 'bg-green-100 text-green-800' },
};

const isLong = (text: string) => text.length > 500 || text.split('\n').length > 12;

const PostCard = ({ post, clubName }: { post: Post; clubName?: string }) => {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const { icon: Icon, color } = TYPES[post.type];
  const by = [post.author, clubName].filter(Boolean).join(', ');
  const long = !!post.text && isLong(post.text);

  return (
    <article className="bg-white rounded-lg shadow-md overflow-hidden mb-6 break-inside-avoid">
      {post.picture && (
        <img src={post.picture} alt={post.type === 'Art' ? t('Art: {title}', { title: post.title }) : ''} className="w-full h-auto" />
      )}
      <div className="p-6">
        <div className="flex flex-wrap items-center gap-3 mb-3 text-sm text-gray-500">
          <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${color}`}>
            <Icon size={12} aria-hidden="true" />
            {t(post.type)}
          </span>
          {post.date}
        </div>
        <h2 className="text-xl font-bold text-gray-900 break-words">
          {post.title}
          {post.sample && <span className="text-sm font-normal text-gray-500"> {t('(Sample)')}</span>}
        </h2>
        {by && <p className="text-sm text-brand-700 mt-1">{t('By {name}', { name: by })}</p>}
        {post.text && (
          <p className={`mt-4 text-gray-700 leading-relaxed whitespace-pre-line break-words ${long && !open ? 'line-clamp-[10]' : ''}`}>
            {post.text}
          </p>
        )}
        {long && (
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            className="mt-3 text-sm font-semibold text-brand-600 hover:text-brand-700"
          >
            {t(open ? 'Show less' : 'Read more')}
          </button>
        )}
        {post.link && (
          <a
            href={post.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex w-fit items-center gap-2 font-semibold text-brand-600 hover:text-brand-700"
          >
            {post.type === 'Song' ? <Headphones size={18} /> : <ExternalLink size={18} />}
            {t(post.type === 'Song' ? 'Listen' : 'Open the link')}
          </a>
        )}
      </div>
    </article>
  );
};

const Blogs = () => {
  const { t } = useLanguage();
  const posts = useApi<Post[]>('posts');
  const clubs = useApi<Club[]>('clubs');

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{t('Blogs')}</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {t('Poems, art, songs and stories by the members of our youth clubs')}
          </p>
        </div>

        <section className="bg-gradient-to-r from-brand-600 to-brand-700 text-white rounded-lg shadow-md p-6 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold">{t('Send your work')}</h2>
            <p className="mt-1 text-brand-100">
              {t('Are you a youth club member? Send us your poem, art, song or blog post. The Regional Board checks it and posts it here.')}
            </p>
          </div>
          {SEND_WORK_URL ? (
            <a
              href={SEND_WORK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 inline-flex items-center justify-center gap-2 bg-white text-brand-700 font-semibold px-6 py-3 rounded-lg hover:bg-brand-50 transition-colors"
            >
              <Send size={18} />
              {t('Send your work')}
            </a>
          ) : (
            <span className="flex-shrink-0 text-center border border-white/60 font-semibold px-6 py-3 rounded-lg">
              {t('Opening soon')}
            </span>
          )}
        </section>

        {posts.error && <p role="alert" className="bg-red-50 text-red-800 rounded-lg p-4">{posts.error}</p>}
        {!posts.data && !posts.error && <p className="text-center text-gray-600">{t('Loading…')}</p>}
        {posts.data?.length === 0 && (
          <p className="text-center text-gray-600 py-12">{t('Nothing has been posted yet. Yours could be the first.')}</p>
        )}
        <div className="sm:columns-2 lg:columns-3 gap-6">
          {posts.data?.map((post) => (
            <PostCard key={post.id} post={post} clubName={clubs.data?.find((c) => c.id === post.clubId)?.name} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blogs;

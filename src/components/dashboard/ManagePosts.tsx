import { useRef, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { api, errorMessage } from '../../api';
import type { Club } from '../../../shared/clubs';
import { MAX_PICTURE_LENGTH, POST_TYPES, type Post } from '../../../shared/posts';

const inputClass =
  'w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent';

const emptyForm = { title: '', type: POST_TYPES[0] as string, author: '', clubId: '', text: '', link: '' };

/** Shrinks a picture to a JPEG that fits, as base64. */
async function shrink(file: File): Promise<string> {
  const image = await createImageBitmap(file).catch(() => {
    throw new Error('The picture could not be read. Use a JPG or PNG file.');
  });
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d')!;
  for (const longest of [1400, 1000, 700]) {
    const scale = Math.min(1, longest / Math.max(image.width, image.height));
    canvas.width = Math.max(1, Math.round(image.width * scale));
    canvas.height = Math.max(1, Math.round(image.height * scale));
    // JPEG has no transparency, so put white behind the picture.
    context.fillStyle = '#fff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    const data = canvas.toDataURL('image/jpeg', 0.82).split(',')[1];
    if (data.length <= MAX_PICTURE_LENGTH) return data;
  }
  throw new Error('The picture is too large.');
}

interface Props {
  clubs: Club[];
  posts: Post[];
  onChanged: () => Promise<void>;
}

const ManagePosts = ({ clubs, posts, onChanged }: Props) => {
  const [form, setForm] = useState(emptyForm);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const file = useRef<HTMLInputElement>(null);
  const set = (change: Partial<typeof emptyForm>) => setForm({ ...form, ...change });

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
    const chosen = file.current?.files?.[0];
    const saved = await run(async () =>
      api('posts', 'POST', { ...form, ...(chosen && { picture: await shrink(chosen) }) })
    );
    if (saved) {
      setForm(emptyForm);
      if (file.current) file.current.value = '';
    }
  };

  const remove = (post: Post) => {
    if (window.confirm(`Delete "${post.title}" from the Blogs page?`)) {
      void run(() => api(`posts?id=${encodeURIComponent(post.id)}`, 'DELETE'));
    }
  };

  const needsText = form.type === 'Blog post' || form.type === 'Poem';

  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">Post a member's work</h3>
      <p className="text-gray-600 mb-6">It appears on the Blogs page for everyone as soon as you post it.</p>

      <form onSubmit={add} className="bg-gray-50 rounded-lg p-4 mb-8 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <label className="text-sm font-medium text-gray-700">
            Title
            <input value={form.title} onChange={(e) => set({ title: e.target.value })} maxLength={120} required className={inputClass} />
          </label>
          <label className="text-sm font-medium text-gray-700">
            Kind of post
            <select value={form.type} onChange={(e) => set({ type: e.target.value })} className={inputClass}>
              {POST_TYPES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <label className="text-sm font-medium text-gray-700">
            Member's name
            <input value={form.author} onChange={(e) => set({ author: e.target.value })} maxLength={80} required className={inputClass} />
          </label>
          <label className="text-sm font-medium text-gray-700">
            Club
            <select value={form.clubId} onChange={(e) => set({ clubId: e.target.value })} required className={inputClass}>
              <option value="">Choose a club</option>
              {clubs.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </label>
        </div>
        <label className="block text-sm font-medium text-gray-700">
          {needsText ? 'Text' : form.type === 'Song' ? 'Words of the song (optional with a link)' : 'About the art (optional)'}
          <textarea value={form.text} onChange={(e) => set({ text: e.target.value })} rows={8} maxLength={20000} required={needsText} className={inputClass} />
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="text-sm font-medium text-gray-700">
            Picture{form.type === 'Art' ? '' : ' (optional)'}
            <input ref={file} type="file" accept="image/*" required={form.type === 'Art'} className={`${inputClass} bg-white`} />
          </label>
          <label className="text-sm font-medium text-gray-700">
            {form.type === 'Song' ? 'Link to listen, such as YouTube' : 'Link (optional)'}
            <input type="url" value={form.link} onChange={(e) => set({ link: e.target.value })} placeholder="https://" maxLength={500} className={inputClass} />
          </label>
        </div>
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        <button
          type="submit"
          disabled={busy}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-300"
        >
          Post
        </button>
      </form>

      <h3 className="text-lg font-semibold text-gray-900 mb-4">On the Blogs page</h3>
      {posts.length === 0 && <p className="text-gray-600">Nothing has been posted yet.</p>}
      <div className="space-y-3">
        {posts.map((post) => (
          <div key={post.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">{post.title}{post.sample && ' (Sample)'}</p>
              <p className="text-sm text-gray-600">
                {[post.date, post.type, post.author, clubs.find((c) => c.id === post.clubId)?.name].filter(Boolean).join(' · ')}
              </p>
            </div>
            <button
              onClick={() => remove(post)}
              disabled={busy}
              aria-label={`Delete ${post.title}`}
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

export default ManagePosts;

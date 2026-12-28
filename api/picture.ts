import { handle, HttpError, idParam } from '../server/http.js';
import { getStore } from '../server/store.js';

/** The picture of a post on the Blogs page. */
export const GET = handle(async (request) => {
  const picture = await getStore().get<string>('pictures', idParam(request));
  if (!picture) throw new HttpError(404, 'That picture does not exist.');
  return new Response(Buffer.from(picture, 'base64'), {
    headers: {
      'Content-Type': 'image/jpeg',
      'X-Content-Type-Options': 'nosniff',
      // Short enough that a deleted picture soon stops being shown.
      'Cache-Control': 'public, max-age=3600',
    },
  });
});

import { randomUUID } from 'node:crypto';
import { requireBoardMember } from '../server/auth.js';
import { deletePost, loadClubs, loadPosts } from '../server/data.js';
import { handle, HttpError, idParam, json, readJson, text } from '../server/http.js';
import { getStore } from '../server/store.js';
import { todayInSriLanka } from '../shared/leaderboard.js';
import { MAX_PICTURE_LENGTH, POST_TYPES, type Post } from '../shared/posts.js';

const optional = (value: unknown, label: string, max: number) =>
  value === undefined || value === '' ? undefined : text(value, label, max);

function validLink(value: unknown): string | undefined {
  const link = optional(value, 'The link', 500);
  if (link && !(URL.canParse(link) && new URL(link).protocol === 'https:')) {
    throw new HttpError(400, 'The link must be a full address that starts with https://');
  }
  return link;
}

/** A JPEG as base64, checked by its first bytes. */
function validPicture(value: unknown): string | undefined {
  if (value === undefined || value === '') return undefined;
  if (typeof value !== 'string' || !/^\/9j\/[A-Za-z0-9+/]+={0,2}$/.test(value)) {
    throw new HttpError(400, 'The picture could not be read. Try another one.');
  }
  if (value.length > MAX_PICTURE_LENGTH) throw new HttpError(400, 'The picture is too large.');
  return value;
}

export const GET = handle(async () => json(await loadPosts()));

export const POST = handle(async (request) => {
  requireBoardMember(request);
  const body = await readJson(request);
  const title = text(body.title, 'Title');
  const type = POST_TYPES.find((t) => t === body.type);
  if (!type) throw new HttpError(400, 'Choose a kind of post.');
  const author = text(body.author, "The member's name", 80);
  const clubId = text(body.clubId, 'Club');
  if (!(await loadClubs()).some((c) => c.id === clubId)) throw new HttpError(400, 'That club does not exist.');
  const words = optional(body.text, 'The text', 20_000);
  const link = validLink(body.link);
  const picture = validPicture(body.picture);
  if (type === 'Art' && !picture) throw new HttpError(400, 'Add a picture of the art.');
  if (type === 'Song' && !words && !link) throw new HttpError(400, 'Add a link to the song or its words.');
  if ((type === 'Blog post' || type === 'Poem') && !words) throw new HttpError(400, 'Add the text.');

  const id = randomUUID();
  const post: Post = {
    id,
    title,
    type,
    author,
    clubId,
    date: todayInSriLanka(),
    ...(words && { text: words }),
    ...(link && { link }),
    ...(picture && { picture: `/api/picture?id=${id}` }),
  };
  if (picture) await getStore().put('pictures', id, picture);
  await getStore().put('posts', id, post);
  return json(post, { status: 201 });
});

export const DELETE = handle(async (request) => {
  requireBoardMember(request);
  await deletePost(idParam(request));
  return json({ ok: true });
});

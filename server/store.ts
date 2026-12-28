import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

/** Named collections of JSON records, plus counters. */
export interface Store {
  all<T>(collection: string): Promise<Record<string, T>>;
  get<T>(collection: string, id: string): Promise<T | null>;
  put(collection: string, id: string, value: unknown): Promise<void>;
  remove(collection: string, id: string): Promise<void>;
  /** Counts within a time limit, then starts again. */
  increment(key: string, ttlSeconds: number): Promise<number>;
  /** 1, 2, 3 and so on. Never gives the same number twice. */
  next(counter: string): Promise<number>;
}

export class StoreNotConfigured extends Error {}

const PREFIX = 'youthclubs:';

/** Upstash Redis over its REST API, as connected through the Vercel Marketplace. */
export function redisStore(url: string, token: string): Store {
  async function run(...commands: (string | number)[][]): Promise<unknown[]> {
    const response = await fetch(`${url.replace(/\/$/, '')}/multi-exec`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(commands),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`Redis request failed with status ${response.status}`);
    const results = (await response.json()) as { result?: unknown; error?: string }[];
    return results.map((r) => {
      if (r.error) throw new Error(`Redis command failed: ${r.error}`);
      return r.result;
    });
  }

  return {
    async all<T>(collection: string) {
      const [flat] = (await run(['HGETALL', PREFIX + collection])) as [string[]];
      const records: Record<string, T> = {};
      for (let i = 0; i < flat.length; i += 2) records[flat[i]] = JSON.parse(flat[i + 1]) as T;
      return records;
    },
    async get<T>(collection: string, id: string) {
      const [value] = await run(['HGET', PREFIX + collection, id]);
      return typeof value === 'string' ? (JSON.parse(value) as T) : null;
    },
    async put(collection, id, value) {
      await run(['HSET', PREFIX + collection, id, JSON.stringify(value)]);
    },
    async remove(collection, id) {
      await run(['HDEL', PREFIX + collection, id]);
    },
    async increment(key, ttlSeconds) {
      const [, count] = await run(
        ['SET', PREFIX + key, 0, 'EX', ttlSeconds, 'NX'],
        ['INCR', PREFIX + key]
      );
      return Number(count);
    },
    async next(counter) {
      const [count] = await run(['HINCRBY', `${PREFIX}counters`, counter, 1]);
      return Number(count);
    },
  };
}

/** Local development only: one JSON file. */
export function fileStore(file: string): Store {
  type Data = Record<string, Record<string, unknown>>;
  const counters = new Map<string, { count: number; expires: number }>();
  let queue: Promise<unknown> = Promise.resolve();

  async function load(): Promise<Data> {
    try {
      return JSON.parse(await readFile(file, 'utf8')) as Data;
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') return {};
      throw error;
    }
  }
  function change(edit: (data: Data) => void): Promise<void> {
    const next = queue.then(async () => {
      const data = await load();
      edit(data);
      await mkdir(path.dirname(file), { recursive: true });
      await writeFile(file, JSON.stringify(data, null, 2));
    });
    queue = next.catch(() => undefined);
    return next;
  }

  return {
    async all<T>(collection: string) {
      await queue;
      return ((await load())[collection] ?? {}) as Record<string, T>;
    },
    async get<T>(collection: string, id: string) {
      await queue;
      return ((await load())[collection]?.[id] ?? null) as T | null;
    },
    put: (collection, id, value) =>
      change((data) => {
        (data[collection] ??= {})[id] = value;
      }),
    remove: (collection, id) =>
      change((data) => {
        delete data[collection]?.[id];
      }),
    async increment(key, ttlSeconds) {
      const now = Date.now();
      const current = counters.get(key);
      const entry =
        current && current.expires > now ? current : { count: 0, expires: now + ttlSeconds * 1000 };
      entry.count++;
      counters.set(key, entry);
      return entry.count;
    },
    async next(counter) {
      let count = 0;
      await change((data) => {
        const counters = (data.counters ??= {});
        count = Number(counters[counter] ?? 0) + 1;
        counters[counter] = count;
      });
      return count;
    },
  };
}

let store: Store | undefined;

export function getStore(): Store {
  if (store) return store;
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) store = redisStore(url, token);
  // Vercel's disk is not kept between requests, so never fall back to a file there.
  else if (process.env.VERCEL) throw new StoreNotConfigured();
  else store = fileStore(process.env.LOCAL_DATA_FILE ?? path.join(process.cwd(), '.data', 'store.json'));
  return store;
}

import { loadClubs, loadEvents } from '../server/data.js';
import { handle, json } from '../server/http.js';
import { buildLeaderboard, forVisitors, todayInSriLanka } from '../shared/leaderboard.js';
import { RULES } from '../shared/rules.js';

export const GET = handle(async () => {
  const [clubs, events] = await Promise.all([loadClubs(), loadEvents()]);
  return json(forVisitors(buildLeaderboard(clubs, events, RULES, todayInSriLanka())));
});

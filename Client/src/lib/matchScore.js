// Match score between two players, 0-100. Pure functions, so the Node.js server can reuse them.

export const WEIGHTS = {
  games: 40, // without a shared game there is nothing to play together
  platform: 20, // different platforms often cannot play together
  hours: 20, // both need to be online at the same time
  level: 10, // a small gap is more fun for both sides
  rating: 10, // past experience of other players
};

export const averageRating = (player) =>
  player.ratings.length ? player.ratings.reduce((a, b) => a + b, 0) / player.ratings.length : null;

export function matchScore(me, other) {
  const shared = me.games.filter((g) => other.games.some((o) => o.name === g.name));
  const samePlatform = me.platforms.filter((p) => other.platforms.includes(p));
  const sameHours = me.hours.filter((h) => other.hours.includes(h));

  const levelGap = shared.length
    ? shared.reduce((sum, g) => sum + Math.abs(g.level - other.games.find((o) => o.name === g.name).level), 0) / shared.length
    : null;

  const rating = averageRating(other);

  const parts = [
    {
      key: 'games',
      label: `Shared games: ${shared.length} of ${me.games.length}`,
      points: me.games.length ? (WEIGHTS.games * shared.length) / me.games.length : 0,
    },
    {
      key: 'platform',
      label: samePlatform.length ? `Same platform: ${samePlatform.join(', ')}` : 'No shared platform',
      points: samePlatform.length ? WEIGHTS.platform : 0,
    },
    {
      key: 'hours',
      label: sameHours.length ? `Active at the same time: ${sameHours.join(', ')}` : 'No overlapping hours',
      points: me.hours.length ? (WEIGHTS.hours * sameHours.length) / me.hours.length : 0,
    },
    {
      key: 'level',
      label: levelGap === null ? 'No shared game to compare levels' : `Average level gap: ${levelGap.toFixed(1)}`,
      points: levelGap === null ? 0 : WEIGHTS.level * (1 - levelGap / 3),
    },
    {
      key: 'rating',
      label: rating === null ? 'No ratings yet (neutral score)' : `Rating from players: ${rating.toFixed(1)} / 5`,
      points: (WEIGHTS.rating * (rating ?? 2.5)) / 5,
    },
  ].map((part) => ({ ...part, points: Math.round(part.points), max: WEIGHTS[part.key] }));

  return { total: parts.reduce((sum, part) => sum + part.points, 0), parts };
}

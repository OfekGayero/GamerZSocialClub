// The lecturer's challenge: a match score 0-100 between two players, with a breakdown.
const WEIGHTS = {
    games: 40, // without a shared game there is nothing to play together
    platform: 20, // different platforms often cannot play together
    hours: 20, // both need to be online at the same time
    level: 10, // a small gap is more fun for both sides
    rating: 10, // past experience of other players
};

export const averageRating = (player) =>
    player.ratings.length
        ? player.ratings.reduce((sum, r) => sum + r.stars, 0) / player.ratings.length
        : null;

export const matchScore = (me, other) => {
    const shared = me.games.filter((g) => other.games.some((o) => o.gameId === g.gameId));
    const hasSamePlatform = me.platforms.some((p) => other.platforms.includes(p));
    const sameHours = me.hours.filter((h) => other.hours.includes(h));

    // The average level difference in the shared games (0 to 3)
    const gapSum = shared.reduce((sum, g) => {
        const theirs = other.games.find((o) => o.gameId === g.gameId);
        return sum + Math.abs(g.level - theirs.level);
    }, 0);

    const rating = averageRating(other) ?? 2.5; // no ratings yet = neutral

    const breakdown = {
        games: me.games.length ? (WEIGHTS.games * shared.length) / me.games.length : 0,
        platform: hasSamePlatform ? WEIGHTS.platform : 0,
        hours: me.hours.length ? (WEIGHTS.hours * sameHours.length) / me.hours.length : 0,
        level: shared.length ? WEIGHTS.level * (1 - gapSum / shared.length / 3) : 0,
        rating: (WEIGHTS.rating * rating) / 5,
    };

    let score = 0;
    for (const key in breakdown) {
        breakdown[key] = Math.round(breakdown[key]);
        score += breakdown[key];
    }
    return { score, breakdown };
};

// Helpers for random team generation.

// Returns copies of the players with the same ability, and the pinned groups
// remapped to those copies. TeamGenerator checks pinned players by object
// identity (Team.containsAll), so the groups must point at the same objects
// that are passed as players. The original players are never modified.
export function withEqualAbility(players, groups, ability = 5) {
    const copies = new Map(players.map(p => [p, {...p, ability}]));
    return {
        players: players.map(p => copies.get(p)),
        groups: groups.map(group => group.map(p => copies.get(p) || p)),
    };
}

// Unbiased Fisher-Yates shuffle. Returns a new array.
export function shuffle(items, random = Math.random) {
    const result = items.slice();
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}

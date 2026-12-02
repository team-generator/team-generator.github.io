// Splits players into `quantity` teams whose skill totals are as close as
// possible. Team sizes differ by at most one. `teamsSelected[i]` lists the
// players pinned to team i (compared by object identity); they never move.
//
// Search: many random starting splits, each improved by swapping two free
// players between teams while the spread of totals goes down. It is fast
// (well under 100 ms for 40 players) and finds the optimum in practice. The
// random starts also mean that, among equally balanced splits, a different
// one comes out each time; in random mode every player is worth the same,
// so the first random split is returned as is.

const RESTARTS = 60;

export default function generateTeams(players, quantity, teamsSelected = [], random = Math.random) {
    quantity = Math.max(1, Math.min(quantity, players.length));
    if (!players.length) return [];

    const pinnedTeam = new Map();
    teamsSelected.forEach((group, team) => (group || []).forEach(p => {
        if (team < quantity && players.includes(p)) pinnedTeam.set(p, team);
    }));
    const free = players.filter(p => !pinnedTeam.has(p));
    const sizes = teamSizes(players.length, quantity, pinnedTeam);

    let best = null;
    for (let r = 0; r < RESTARTS; r++) {
        const assignment = randomSplit(players, free, pinnedTeam, sizes, quantity, random);
        improve(assignment, free, quantity);
        if (!best || spread(assignment.totals) < spread(best.totals)) best = assignment;
        if (spread(best.totals) === 0) break;
    }

    return best.members.map(members => new Team(shuffle(members, random)));
}

// Sizes as even as possible; a team with more pinned players than its share
// keeps them all and the others shrink.
function teamSizes(total, quantity, pinnedTeam) {
    const pinnedCount = new Array(quantity).fill(0);
    pinnedTeam.forEach(team => pinnedCount[team]++);
    const sizes = new Array(quantity).fill(0).map((_, i) =>
        Math.floor(total / quantity) + (i < total % quantity ? 1 : 0));
    // The extra slots go to the teams that need them for their pins.
    let excess = 0;
    sizes.forEach((size, i) => {
        if (pinnedCount[i] > size) {
            excess += pinnedCount[i] - size;
            sizes[i] = pinnedCount[i];
        }
    });
    while (excess > 0) {
        const roomy = sizes
            .map((size, i) => ({i, room: size - pinnedCount[i], size}))
            .filter(x => x.room > 0)
            .sort((a, b) => b.size - a.size)[0];
        if (!roomy) break;
        sizes[roomy.i]--;
        excess--;
    }
    return sizes;
}

function randomSplit(players, free, pinnedTeam, sizes, quantity, random) {
    const members = new Array(quantity).fill(0).map(() => []);
    pinnedTeam.forEach((team, p) => members[team].push(p));
    const pool = shuffle(free, random);
    for (let team = 0; team < quantity; team++) {
        while (members[team].length < sizes[team] && pool.length) members[team].push(pool.pop());
    }
    // Rounding leftovers (only possible with odd pin layouts).
    while (pool.length) members[members.length - 1].push(pool.pop());
    const teamOf = new Map();
    members.forEach((list, team) => list.forEach(p => teamOf.set(p, team)));
    return {members, teamOf, totals: members.map(sum)};
}

// Swap two free players from different teams while it reduces the spread.
function improve(a, free, quantity) {
    if (quantity < 2) return;
    let improved = true;
    while (improved) {
        improved = false;
        for (let i = 0; i < free.length; i++) {
            for (let j = i + 1; j < free.length; j++) {
                const p = free[i], q = free[j];
                const tp = a.teamOf.get(p), tq = a.teamOf.get(q);
                const delta = q.ability - p.ability;
                if (tp === tq || delta === 0) continue;
                const before = spread(a.totals);
                a.totals[tp] += delta;
                a.totals[tq] -= delta;
                if (spread(a.totals) < before - 1e-9) {
                    a.members[tp][a.members[tp].indexOf(p)] = q;
                    a.members[tq][a.members[tq].indexOf(q)] = p;
                    a.teamOf.set(p, tq);
                    a.teamOf.set(q, tp);
                    improved = true;
                } else {
                    a.totals[tp] -= delta;
                    a.totals[tq] += delta;
                }
            }
        }
    }
}

// Sum of squared differences from the mean: same ordering as the variance.
function spread(totals) {
    const mean = totals.reduce((s, x) => s + x, 0) / totals.length;
    return totals.reduce((s, x) => s + (x - mean) * (x - mean), 0);
}

function sum(players) {
    return players.reduce((s, p) => s + p.ability, 0);
}

function shuffle(items, random) {
    const a = items.slice();
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

export class Team {
    constructor(players) {
        this.players = players;
    }

    ability() {
        return this.players.reduce((s, p) => s + p.ability, 0);
    }
}

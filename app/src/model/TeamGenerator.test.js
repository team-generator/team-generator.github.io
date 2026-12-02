import generateTeams from './TeamGenerator';

const players = (abilities) => abilities.map((ability, i) => ({name: 'p' + i, ability}));
const totals = teams => teams.map(t => t.ability());
const spreadOf = teams => Math.max(...totals(teams)) - Math.min(...totals(teams));
const sizes = teams => teams.map(t => t.players.length);

describe('generateTeams', () => {
    it('keeps team sizes within one player', () => {
        expect(sizes(generateTeams(players(new Array(11).fill(5)), 3)).sort()).toEqual([3, 4, 4]);
        expect(sizes(generateTeams(players(new Array(10).fill(5)), 4)).sort()).toEqual([2, 2, 3, 3]);
    });

    it('uses every player exactly once', () => {
        const ps = players([3, 9, 4, 7, 1, 8, 6, 2, 5]);
        const out = generateTeams(ps, 3).flatMap(t => t.players);
        expect(out).toHaveLength(ps.length);
        expect(new Set(out)).toEqual(new Set(ps));
    });

    it('finds a perfect split when there is one', () => {
        // Same sample as the landing: 34 vs 34
        const ps = players([9, 7, 6, 7, 5, 8, 8, 6, 7, 5]);
        for (let i = 0; i < 20; i++) expect(spreadOf(generateTeams(ps, 2))).toBe(0);
    });

    it('balances four teams closely', () => {
        let seed = 7;
        const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
        for (let k = 0; k < 20; k++) {
            const ps = players(Array.from({length: 20}, () => 1 + Math.floor(random() * 10)));
            expect(spreadOf(generateTeams(ps, 4))).toBeLessThanOrEqual(2);
        }
    });

    it('respects pinned players', () => {
        const ps = players([9, 8, 7, 6, 5, 4, 3, 2, 1, 10]);
        for (let i = 0; i < 20; i++) {
            const teams = generateTeams(ps, 3, [[ps[0], ps[1]], [], [ps[9]]]);
            expect(teams[0].players).toEqual(expect.arrayContaining([ps[0], ps[1]]));
            expect(teams[2].players).toContain(ps[9]);
        }
    });

    it('ignores pins to teams that no longer exist', () => {
        const ps = players([1, 2, 3, 4]);
        expect(sizes(generateTeams(ps, 2, [[], [], [ps[0]]]))).toEqual([2, 2]);
    });

    it('gives different splits among equally balanced ones', () => {
        const ps = players(new Array(10).fill(5));
        const seen = new Set();
        for (let i = 0; i < 20; i++) seen.add(generateTeams(ps, 2)[0].players.map(p => p.name).sort().join());
        expect(seen.size).toBeGreaterThan(5);
    });

    it('handles a 40 player list quickly', () => {
        const ps = players(Array.from({length: 40}, (_, i) => (i * 7) % 10 + 1));
        const start = Date.now();
        generateTeams(ps, 4);
        expect(Date.now() - start).toBeLessThan(1000);
    });
});

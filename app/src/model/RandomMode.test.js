import {shuffle, withEqualAbility} from './RandomMode';
import generateTeams from './TeamGenerator';

const makePlayers = () => [
    {name: 'Ana', ability: 9},
    {name: 'Beto', ability: 2},
    {name: 'Caro', ability: 7},
    {name: 'Dani', ability: 4},
];

describe('withEqualAbility', () => {
    it('copies players with ability 5 and leaves the originals untouched', () => {
        const players = makePlayers();
        const {players: copies} = withEqualAbility(players, []);

        expect(copies.map(p => p.ability)).toEqual([5, 5, 5, 5]);
        expect(copies.map(p => p.name)).toEqual(['Ana', 'Beto', 'Caro', 'Dani']);
        expect(players.map(p => p.ability)).toEqual([9, 2, 7, 4]);
        copies.forEach((copy, i) => expect(copy).not.toBe(players[i]));
    });

    it('remaps pinned groups to the copies', () => {
        const players = makePlayers();
        const {players: copies, groups} = withEqualAbility(players, [[players[0]], [players[2]]]);

        expect(groups[0][0]).toBe(copies[0]);
        expect(groups[1][0]).toBe(copies[2]);
    });

    it('keeps pinned players in their team when generating', () => {
        const players = makePlayers();
        // Beto pinned to team 2, Ana to team 1
        const {players: copies, groups} = withEqualAbility(players, [[players[0]], [players[1]]]);

        const teams = generateTeams(copies, 2, groups);

        expect(teams).toHaveLength(2);
        expect(teams[0].players.map(p => p.name)).toContain('Ana');
        expect(teams[1].players.map(p => p.name)).toContain('Beto');
        teams.forEach(team => expect(team.ability()).toBe(10));
    });
});

describe('shuffle', () => {
    it('returns a permutation without modifying the input', () => {
        const input = [1, 2, 3, 4, 5];
        const result = shuffle(input);

        expect(input).toEqual([1, 2, 3, 4, 5]);
        expect(result).not.toBe(input);
        expect(result.slice().sort()).toEqual([1, 2, 3, 4, 5]);
    });

    it('uses the given random source', () => {
        // random() always 0 moves each element to the front in turn
        expect(shuffle([1, 2, 3, 4], () => 0)).toEqual([2, 3, 4, 1]);
    });
});

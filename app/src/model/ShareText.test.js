import {formatTeamsText} from './ShareText';
import {strings} from '../i18n';

const teams = [
    {players: [{name: 'Ana', ability: 9}, {name: 'Caro', ability: 7}]},
    {players: [{name: 'Beto', ability: 2}, {name: 'Dani', ability: 4}]},
];

describe('formatTeamsText', () => {
    it('formats the teams in Spanish', () => {
        expect(formatTeamsText(teams, strings.es, 'https://team-generator.github.io/')).toBe(
            'Equipos armados con Team Generator\n\n' +
            '*Equipo 1*\n• Ana\n• Caro\n\n' +
            '*Equipo 2*\n• Beto\n• Dani\n\n' +
            'Arma tus equipos gratis: https://team-generator.github.io/'
        );
    });

    it('formats the teams in English', () => {
        expect(formatTeamsText(teams, strings.en, 'https://team-generator.github.io/en/')).toBe(
            'Teams made with Team Generator\n\n' +
            '*Team 1*\n• Ana\n• Caro\n\n' +
            '*Team 2*\n• Beto\n• Dani\n\n' +
            'Make your teams for free: https://team-generator.github.io/en/'
        );
    });

    it('never includes skills', () => {
        // Skills that can't be confused with team numbers
        const rated = [
            {players: [{name: 'Ana', ability: 87}]},
            {players: [{name: 'Beto', ability: 6.5}]},
        ];
        const text = formatTeamsText(rated, strings.es, 'https://x/');
        expect(text).not.toContain('87');
        expect(text).not.toContain('6.5');
    });
});

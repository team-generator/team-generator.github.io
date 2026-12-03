import {parsePlayerList} from './ParsePlayerList';

const names = text => parsePlayerList(text).map(p => p.name);

describe('parsePlayerList', () => {
    it('reads a WhatsApp list with title, numbering and emojis', () => {
        const text = '⚽ Fútbol jueves 21hs:\n1. Juan ✅\n2) pedro\n3 - Ana 🧤\n4.Martín\n\n5. 👍';
        expect(names(text)).toEqual(['Juan', 'Pedro', 'Ana', 'Martín']);
    });

    it('reads bullets and plain lines', () => {
        expect(names('- Sofía\n• Tomás\n* Julia\nCarla')).toEqual(['Sofía', 'Tomás', 'Julia', 'Carla']);
    });

    it('reads an optional skill', () => {
        expect(parsePlayerList('Juan, 8\nAna (7)\nPedro - 6\nLuis\t9\nCarla; 7.5\nBeto')).toEqual([
            {name: 'Juan', ability: 8},
            {name: 'Ana', ability: 7},
            {name: 'Pedro', ability: 6},
            {name: 'Luis', ability: 9},
            {name: 'Carla', ability: 7.5},
            {name: 'Beto', ability: null},
        ]);
    });

    it('ignores numbers that are not a 1-10 skill', () => {
        expect(parsePlayerList('Juan, 15')).toEqual([{name: 'Juan, 15', ability: null}]);
    });

    it('keeps names with several words and skips long sentences', () => {
        expect(names('1. Juan Carlos Pérez\nAlguien trae la pelota y los petos por favor')).toEqual(['Juan Carlos Pérez']);
    });

    it('drops repeated names', () => {
        expect(names('Juan\njuan\nJUAN ✅')).toEqual(['Juan']);
    });

    it('handles empty input', () => {
        expect(parsePlayerList('')).toEqual([]);
        expect(parsePlayerList(undefined)).toEqual([]);
    });
});

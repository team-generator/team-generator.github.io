// Turns a pasted list (typically a WhatsApp message) into players.
//
//   "⚽ Partido jueves:\n1. Juan ✅\n2) pedro, 8\n- Ana (7)"
//   → [{name: 'Juan', ability: null}, {name: 'Pedro', ability: 8}, {name: 'Ana', ability: 7}]
//
// One player per line. Numbering, bullets and emojis are dropped, lines that
// look like a title (ending in ':' or longer than a name) are skipped, and an
// optional 1–10 skill can follow the name after a comma, dash, tab or in
// parentheses. Repeated names are kept once.

const EMOJI = /[←-⇿⌀-➿⬀-⯿️‍⃣]|[\uD83C-\uDBFF][\uDC00-\uDFFF]/g;
const MARKER = /^(?:\d{1,3}\s*[.)\-:°º]?\s+|\d{1,3}[.)\-:°º]\s*|[-*•·–—>]+\s*)/;
const SKILL_AFTER = /^(.*?)\s*(?:[,;:\t]|\s[-–]\s?)\s*(\d{1,2}(?:[.,]\d)?)\s*$/;
const SKILL_PAREN = /^(.*?)\s*\((\d{1,2}(?:[.,]\d)?)\)\s*$/;
// Explicit letter ranges: CRA 3's Babel mangles \p{L} regexes.
const LETTER = 'A-Za-z0-9\\u00C0-\\u024F\\u0370-\\u03FF\\u0400-\\u04FF';
const EDGE_JUNK = new RegExp(`^[^${LETTER}]+|[^${LETTER}.')]+$`, 'g');
const MAX_WORDS = 4;

export function parsePlayerList(text) {
    const seen = new Set();
    const players = [];
    (text || '').split(/\r?\n/).forEach(raw => {
        let line = raw.replace(/\t/g, ', ').replace(EMOJI, ' ').replace(/\s+/g, ' ').trim();
        if (!line || line.endsWith(':')) return;
        line = line.replace(MARKER, '').trim();

        let ability = null;
        const match = line.match(SKILL_PAREN) || line.match(SKILL_AFTER);
        if (match) {
            const value = parseFloat(match[2].replace(',', '.'));
            if (value >= 1 && value <= 10) {
                ability = value;
                line = match[1].trim();
            }
        }

        line = line.replace(EDGE_JUNK, '').trim();
        if (!line || line.split(' ').length > MAX_WORDS) return;

        const name = line.charAt(0).toUpperCase() + line.slice(1);
        const key = name.toUpperCase();
        if (seen.has(key)) return;
        seen.add(key);
        players.push({name, ability});
    });
    return players;
}

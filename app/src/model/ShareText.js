// Plain-text version of the generated teams, meant for chat apps.
// Never includes skills: the text goes to the whole group.
// *bold* is WhatsApp formatting; other apps just show the asterisks.
export function formatTeamsText(teams, strings, appLink) {
    const blocks = teams.map((team, i) => [
        `*${strings.teamName(i + 1)}*`,
        ...team.players.map(player => `• ${player.name}`),
    ].join('\n'));

    return [
        strings.shareHeader,
        ...blocks,
        `${strings.shareFooter} ${appLink}`,
    ].join('\n\n');
}

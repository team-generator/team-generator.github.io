// Language comes from the URL: /en/... is English, anything else is Spanish.
// Switching language is a navigation, so no reactive state is needed.

export const LANGS = ['es', 'en'];

export const strings = {
    es: {
        appTitle: 'Team Generator',
        subtitle: 'Crea equipos fácil y rápido',
        add: 'Agregar',
        editPlayerTitle: 'Editar jugador',
        edit: 'Editar',
        nameExists: 'El nombre ya existe',
        name: 'Nombre',
        ability: 'Habilidad',
        selectPlayers: 'Selecciona los jugadores',
        playersSelected: (n, total) => `${n}/${total} jugadores seleccionados`,
        selectAll: 'Seleccionar todos',
        noTeam: 'Sin equipo',
        editAria: 'Editar jugador',
        deleteAria: 'Eliminar jugador',
        teamSelectAria: 'Equipo del jugador',
        cancel: 'Cancelar',
        playerDeleted: name => `Se eliminó a ${name}`,
        undo: 'Deshacer',
        emptyList: 'Todavía no hay jugadores. Escribe un nombre arriba y toca Agregar (o Enter) para sumar a cada uno.',
        skillOption: n => `Nivel ${n}`,
        moreOptions: name => `Más opciones para ${name}`,
        teamsDiff: 'Diferencia entre equipos:',
        points: n => `${n} ${n === 1 ? 'punto' : 'puntos'}`,
        regenerate: 'Generar de nuevo',
        generateCount: n => `Generar (${n})`,
        teamsShort: 'equipos',
        fewerTeams: 'Menos equipos',
        moreTeams: 'Más equipos',
        generateTeams: 'Generar equipos',
        teams: 'Equipos',
        teamHeader: (n, ability) => `Equipo ${n} - Habilidad ${ability}`,
        teamName: n => `Equipo ${n}`,
        modeLabel: 'Cómo armar los equipos',
        balancedMode: 'Parejos',
        randomMode: 'Al azar',
        pinnedTo: n => `Fijo en el equipo ${n}`,
        shareTeams: 'Compartir equipos',
        teamsCopied: 'Equipos copiados',
        shareFailed: 'No se pudo compartir',
        shareHeader: 'Equipos armados con Team Generator',
        shareFooter: 'Arma tus equipos gratis:',
        playersSavedLocally: 'Jugadores guardados localmente',
        savePlayersLocally: 'Guardar jugadores localmente',
        logOut: 'Cerrar sesión',
        loginPrompt: 'Ingresa para guardar y acceder a tus listas',
        language: 'Idioma',
        howItWorks: '¿Cómo funciona?',
        createdBy: 'Creado por Leonardo R. con ❤ usando ',
        updateAvailable: 'Hay una versión nueva',
        updateNow: 'Actualizar',
    },
    en: {
        appTitle: 'Team Generator',
        subtitle: 'Make teams quickly and easily',
        add: 'Add',
        editPlayerTitle: 'Edit player',
        edit: 'Save',
        nameExists: 'That name already exists',
        name: 'Name',
        ability: 'Skill',
        selectPlayers: 'Select the players',
        playersSelected: (n, total) => `${n}/${total} players selected`,
        selectAll: 'Select all',
        noTeam: 'Any team',
        editAria: 'Edit player',
        deleteAria: 'Delete player',
        teamSelectAria: "Player's team",
        cancel: 'Cancel',
        playerDeleted: name => `${name} deleted`,
        undo: 'Undo',
        emptyList: 'No players yet. Type a name above and tap Add (or Enter) to add each one.',
        skillOption: n => `Skill ${n}`,
        moreOptions: name => `More options for ${name}`,
        teamsDiff: 'Difference between teams:',
        points: n => `${n} ${n === 1 ? 'point' : 'points'}`,
        regenerate: 'Generate again',
        generateCount: n => `Generate (${n})`,
        teamsShort: 'teams',
        fewerTeams: 'Fewer teams',
        moreTeams: 'More teams',
        generateTeams: 'Generate teams',
        teams: 'Teams',
        teamHeader: (n, ability) => `Team ${n} - Skill ${ability}`,
        teamName: n => `Team ${n}`,
        modeLabel: 'How to make the teams',
        balancedMode: 'Balanced',
        randomMode: 'Random',
        pinnedTo: n => `Locked to team ${n}`,
        shareTeams: 'Share teams',
        teamsCopied: 'Teams copied',
        shareFailed: "Couldn't share",
        shareHeader: 'Teams made with Team Generator',
        shareFooter: 'Make your teams for free:',
        playersSavedLocally: 'Players saved locally',
        savePlayersLocally: 'Save players locally',
        logOut: 'Log out',
        loginPrompt: 'Sign in to save and access your lists',
        language: 'Language',
        howItWorks: 'How does it work?',
        createdBy: 'Created by Leonardo R. with ❤ using ',
        updateAvailable: 'A new version is available',
        updateNow: 'Update',
    },
};

function detectLang() {
    const path = window.location.pathname;
    return path === '/en' || path.startsWith('/en/') ? 'en' : 'es';
}

export const lang = detectLang();

export const t = strings[lang];

// URL of the app and of the landing page for each language.
export const appUrl = l => (l === 'en' ? '/en/' : '/');
export const landingUrl = l => (l === 'en' ? '/landing/en/' : '/landing/');

// ?lang=en or ?lang=es redirects to the canonical URL for that language.
// Returns true when a redirect was started.
export function redirectToLangParam() {
    const requested = new URLSearchParams(window.location.search).get('lang');
    if (requested && LANGS.includes(requested) && requested !== lang) {
        window.location.replace(appUrl(requested) + window.location.hash);
        return true;
    }
    return false;
}

// The service worker may serve the Spanish shell for /en/ to returning
// visitors, so fix up lang and title at runtime. Keep the title in sync with
// scripts/postbuild.js.
export function applyDocumentLang() {
    document.documentElement.lang = lang;
    if (lang === 'en') {
        document.title = 'Team Generator App: Split Any Group into Fair Teams';
    }
}

import React from 'react';
import {makeStyles} from '@material-ui/core/styles';
import {t} from '../i18n';

// Team picker shaped like the result chips: a quiet dashed pill when the
// player can go anywhere, a lime pill (same as a pinned chip) when pinned.
const arrow = color => `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='${encodeURIComponent(color)}' d='M7 10l5 5 5-5z'/%3E%3C/svg%3E")`;

const useStyles = makeStyles(theme => ({
    select: {
        appearance: 'none',
        WebkitAppearance: 'none',
        MozAppearance: 'none',
        height: 32,
        maxWidth: 132,
        margin: theme.spacing(0, 0.5),
        padding: '0 26px 0 12px',
        borderRadius: 16,
        font: 'inherit',
        fontSize: 13,
        cursor: 'pointer',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'right 4px center',
        backgroundSize: 20,
        textOverflow: 'ellipsis',
        '&:focus': {outline: 'none', boxShadow: `0 0 0 2px ${theme.palette.secondary.main}`},
    },
    free: {
        color: theme.palette.text.secondary,
        backgroundColor: 'transparent',
        border: '1px dashed rgba(0, 0, 0, 0.3)',
        backgroundImage: arrow('rgba(0,0,0,0.45)'),
    },
    pinned: {
        color: theme.palette.text.primary,
        fontWeight: 500,
        backgroundColor: '#f1f8e9',
        border: '1px solid #689f38',
        backgroundImage: arrow('#689f38'),
    },
}));

export default function TeamSelect({record, teamsQuantity, handleTeamSelectionChange}) {
    const classes = useStyles();
    if (!record.checked) return null;

    const teams = new Array(teamsQuantity).fill(0).map((v, i) => i + 1);
    const pinned = record.teamNumber > 0;

    return (
        <select
            className={`${classes.select} ${pinned ? classes.pinned : classes.free}`}
            value={record.teamNumber}
            onChange={handleTeamSelectionChange(record.player)}
            onClick={e => e.stopPropagation()}
            aria-label={t.teamSelectAria}
        >
            <option value={0}>{t.noTeam}</option>
            {teams.map(v => <option key={v} value={v}>{t.teamName(v)}</option>)}
        </select>
    );
}

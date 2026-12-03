import React from 'react';
import {makeStyles} from '@material-ui/core/styles';
import Card from '@material-ui/core/Card';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import Chip from '@material-ui/core/Chip';
import Menu from '@material-ui/core/Menu';
import MenuItem from '@material-ui/core/MenuItem';
import ShareIcon from '@material-ui/icons/Share';
import PinIcon from './PinIcon';
import {t} from '../i18n';

const useStyles = makeStyles(theme => ({
    title: {
        paddingTop: theme.spacing(3),
    },
    hint: {
        color: theme.palette.text.secondary,
        marginBottom: theme.spacing(1),
    },
    team: {
        marginTop: theme.spacing(1),
    },
    header: {
        backgroundColor: theme.palette.secondary.main,
        color: theme.palette.secondary.contrastText,
        textAlign: 'center',
        padding: theme.spacing(1.5, 2),
        fontSize: 14,
        fontWeight: 500,
    },
    chips: {
        display: 'flex',
        flexWrap: 'wrap',
        listStyle: 'none',
        margin: 0,
        padding: theme.spacing(1.5, 2, 2),
        '& > li': {margin: theme.spacing(0.5)},
    },
    skill: {
        marginLeft: theme.spacing(0.5),
        fontWeight: 500,
        color: theme.palette.text.secondary,
    },
    pinnedChip: {
        backgroundColor: '#f1f8e9',
        boxShadow: 'inset 0 0 0 1px #689f38',
        '&:hover, &:focus': {backgroundColor: '#dcedc8'},
    },
    freeChip: {
        backgroundColor: 'transparent',
        borderColor: 'rgba(0, 0, 0, 0.3)',
    },
    pinIcon: {
        color: '#689f38',
        fontSize: 18,
    },
    share: {
        marginTop: theme.spacing(2),
    },
    shareIcon: {
        marginRight: theme.spacing(1),
        fontSize: 20,
    },
}));

export default function TeamsList({teams, showAbility, pinned = [], onMove, onShare}) {
    const classes = useStyles();
    const [moving, setMoving] = React.useState(null); // {anchor, player, from}

    if (!teams || !teams.length) return <div id="teams"/>;
    const canMove = !!onMove && teams.length > 1;

    return (
        <div>
            <Typography variant="h6" component="h2" className={classes.title} id="teams">
                {t.teams}
            </Typography>
            {canMove && <Typography variant="body2" className={classes.hint}>{t.moveHint}</Typography>}

            {teams.map((team, index) => (
                <Card key={index} className={classes.team} component="section" aria-label={t.teamName(index + 1)}>
                    <div className={classes.header}>
                        {showAbility === false ? t.teamName(index + 1) : t.teamHeader(index + 1, team.ability())}
                    </div>
                    <ul className={classes.chips}>
                        {team.players.map(player => {
                            const isPinned = pinned.indexOf(player.name) !== -1;
                            return (
                                <li key={player.name}>
                                    <Chip
                                        className={isPinned ? classes.pinnedChip : classes.freeChip}
                                        variant={isPinned ? 'default' : 'outlined'}
                                        icon={isPinned ? <PinIcon className={classes.pinIcon}/> : undefined}
                                        label={<>{player.name}{showAbility !== false &&
                                            <span className={classes.skill}>{player.ability}</span>}</>}
                                        clickable={canMove}
                                        aria-haspopup={canMove ? 'true' : undefined}
                                        aria-label={canMove ? t.movePlayer(player.name) : undefined}
                                        onClick={canMove
                                            ? e => setMoving({anchor: e.currentTarget, player, from: index})
                                            : undefined}
                                    />
                                </li>
                            );
                        })}
                    </ul>
                </Card>
            ))}

            <Menu anchorEl={moving && moving.anchor} open={!!moving} onClose={() => setMoving(null)}>
                {moving && teams.map((team, to) => to === moving.from ? null : (
                    <MenuItem key={to} onClick={() => {
                        onMove(moving.player, moving.from, to);
                        setMoving(null);
                    }}>
                        {t.moveTo(to + 1)}
                    </MenuItem>
                ))}
            </Menu>

            <Button className={classes.share} variant="outlined" color="secondary" onClick={onShare}>
                <ShareIcon className={classes.shareIcon}/>
                {t.shareTeams}
            </Button>
        </div>
    );
}

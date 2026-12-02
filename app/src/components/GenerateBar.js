import React from 'react';
import {makeStyles} from '@material-ui/core/styles';
import Paper from '@material-ui/core/Paper';
import IconButton from '@material-ui/core/IconButton';
import Button from '@material-ui/core/Button';
import Typography from '@material-ui/core/Typography';
import RemoveIcon from '@material-ui/icons/Remove';
import AddIcon from '@material-ui/icons/Add';
import PlayArrowIcon from '@material-ui/icons/PlayArrow';
import {t} from '../i18n';

export const MIN_TEAMS = 2;
export const MAX_TEAMS = 10;
export const GENERATE_BAR_HEIGHT = 72;

const useStyles = makeStyles(theme => ({
    bar: {
        position: 'fixed',
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: theme.zIndex.appBar,
        paddingBottom: 'env(safe-area-inset-bottom)',
    },
    inner: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: `${theme.spacing(1)}px`,
        maxWidth: 600,
        height: GENERATE_BAR_HEIGHT,
        margin: '0 auto',
        padding: theme.spacing(0, 2),
    },
    stepper: {
        display: 'flex',
        alignItems: 'center',
    },
    count: {
        minWidth: 64,
        textAlign: 'center',
        lineHeight: 1.2,
    },
    generate: {
        flexShrink: 0,
    },
}));

// Fixed at the bottom so the main action is reachable however long the list is.
export default function GenerateBar({teamsNumber, onTeamsNumberChange, selectedCount, onGenerate}) {
    const classes = useStyles();
    const canGenerate = selectedCount >= teamsNumber;
    return (
        <Paper className={classes.bar} square elevation={8} component="nav" aria-label={t.generateTeams}>
            <div className={classes.inner}>
                <div className={classes.stepper}>
                    <IconButton aria-label={t.fewerTeams} disabled={teamsNumber <= MIN_TEAMS}
                                onClick={() => onTeamsNumberChange(teamsNumber - 1)}>
                        <RemoveIcon/>
                    </IconButton>
                    <Typography className={classes.count} variant="body2" aria-live="polite">
                        <strong>{teamsNumber}</strong><br/>{t.teamsShort}
                    </Typography>
                    <IconButton aria-label={t.moreTeams} disabled={teamsNumber >= MAX_TEAMS}
                                onClick={() => onTeamsNumberChange(teamsNumber + 1)}>
                        <AddIcon/>
                    </IconButton>
                </div>
                <Button className={classes.generate} variant="contained" color="primary" size="large"
                        disabled={!canGenerate} onClick={onGenerate}>
                    <PlayArrowIcon/>{t.generateCount(selectedCount)}
                </Button>
            </div>
        </Paper>
    );
}

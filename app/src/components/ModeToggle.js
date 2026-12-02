import React from 'react';
import {makeStyles} from '@material-ui/core/styles';
import ButtonBase from '@material-ui/core/ButtonBase';
import EqualizerIcon from '@material-ui/icons/Equalizer';
import ShuffleIcon from '@material-ui/icons/Shuffle';
import {t} from '../i18n';

// Segmented "Balanced | Random" control (MUI v4 core has no ToggleButton).
const useStyles = makeStyles(theme => ({
    group: {
        display: 'inline-flex',
        border: `1px solid ${theme.palette.divider}`,
        borderRadius: theme.shape.borderRadius,
        overflow: 'hidden',
        backgroundColor: theme.palette.background.paper,
    },
    button: {
        ...theme.typography.button,
        minHeight: 40,
        padding: theme.spacing(1, 2),
        color: theme.palette.text.secondary,
        '& + &': {borderLeft: `1px solid ${theme.palette.divider}`},
        '&:hover': {backgroundColor: theme.palette.action.hover},
    },
    selected: {
        color: theme.palette.secondary.main,
        backgroundColor: 'rgba(0, 104, 91, 0.12)',
        '&:hover': {backgroundColor: 'rgba(0, 104, 91, 0.16)'},
    },
    icon: {
        fontSize: 20,
        marginRight: theme.spacing(1),
    },
}));

export default function ModeToggle({randomMode, onChange}) {
    const classes = useStyles();
    const option = (value, label, Icon) => {
        const selected = randomMode === value;
        return (
            <ButtonBase className={`${classes.button} ${selected ? classes.selected : ''}`}
                        aria-pressed={selected} onClick={() => onChange(value)}>
                <Icon className={classes.icon}/>{label}
            </ButtonBase>
        );
    };
    return (
        <div className={classes.group} role="group" aria-label={t.modeLabel}>
            {option(false, t.balancedMode, EqualizerIcon)}
            {option(true, t.randomMode, ShuffleIcon)}
        </div>
    );
}

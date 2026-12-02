import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import Input from '@material-ui/core/Input';
import OutlinedInput from '@material-ui/core/OutlinedInput';
import FilledInput from '@material-ui/core/FilledInput';
import InputLabel from '@material-ui/core/InputLabel';
import FormHelperText from '@material-ui/core/FormHelperText';
import FormControl from '@material-ui/core/FormControl';
import Select from '@material-ui/core/Select';
import NativeSelect from '@material-ui/core/NativeSelect';
import {t} from '../i18n';
import PinIcon from './PinIcon';

const useStyles = makeStyles(theme => ({
    root: {
        display: 'flex',
        flexWrap: 'wrap',
    },
    formControl: {
        margin: theme.spacing(1),
        minWidth: 12,
    },
    selectEmpty: {
        marginTop: theme.spacing(2),
    },
    hide:{
        display:'none',
    },
    pin: {
        fontSize: 18,
        color: '#689f38',
        marginRight: 2,
        marginBottom: 6,
        verticalAlign: 'middle',
    },
    pinned: {
        display: 'inline-flex',
        flexDirection: 'row',
        alignItems: 'flex-end',
    }
}));

    export default function TeamSelect(props) {
        let playerRecord = props.record;

    const classes = useStyles();

    let teamsNumber = new Array(props.teamsQuantity).fill(0).map((v,i)=>i+1);
        let formControlClass = playerRecord.checked? classes.formControl:classes.hide;
        let player = playerRecord.player;
        let playerSelection = playerRecord.teamNumber;

        return (
            <FormControl className={`${formControlClass} ${playerSelection > 0 ? classes.pinned : ''}`}>
                {playerSelection > 0 && <PinIcon className={classes.pin} titleAccess={t.pinnedTo(playerSelection)}/>}
                <NativeSelect
                    value={playerSelection}
                    onChange={props.handleTeamSelectionChange(player)}
                    name="age"
                    className={classes.selectEmpty}
                    inputProps={{ 'aria-label': t.teamSelectAria }}
                >
                    <option value={0}>{t.noTeam}</option>
                    {teamsNumber.map((v)=>  <option key={player.name+v} value={v}>{t.teamName(v)}</option>)}
                </NativeSelect>
            </FormControl>

    );
}
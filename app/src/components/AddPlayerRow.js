import React from 'react';
import {makeStyles} from '@material-ui/core/styles';
import TextField from '@material-ui/core/TextField';
import Button from '@material-ui/core/Button';
import AddIcon from '@material-ui/icons/Add';
import SkillSelect, {DEFAULT_SKILL} from './SkillSelect';
import {t} from '../i18n';

const useStyles = makeStyles(theme => ({
    form: {
        display: 'flex',
        alignItems: 'flex-start',
        flexWrap: 'wrap',
        gap: `${theme.spacing(1)}px`,
        padding: theme.spacing(0, 2, 2),
    },
    name: {
        flex: '1 1 96px',
        margin: 0,
    },
    skill: {
        marginTop: 16,
        minWidth: 72,
    },
    button: {
        marginTop: 12,
        minWidth: 48,
        padding: theme.spacing(0.75, 1),
    },
}));

export const capitalize = name => name.charAt(0).toUpperCase() + name.slice(1);

// Name + skill + Enter. Focus stays in the name field so a whole list can be
// typed in a row.
export default function AddPlayerRow({names, randomMode, onAdd}) {
    const classes = useStyles();
    const [name, setName] = React.useState('');
    const [skill, setSkill] = React.useState(DEFAULT_SKILL);
    const nameInput = React.useRef(null);

    const trimmed = name.trim();
    const duplicate = names.some(n => n.toUpperCase() === trimmed.toUpperCase());

    function submit(event) {
        event.preventDefault();
        if (!trimmed || duplicate) return;
        onAdd({name: capitalize(trimmed), ability: randomMode ? DEFAULT_SKILL : skill});
        setName('');
        if (nameInput.current) nameInput.current.focus();
    }

    return (
        <form className={classes.form} onSubmit={submit} noValidate autoComplete="off">
            <TextField id="new-player-name" className={classes.name} label={t.name} value={name} inputRef={nameInput}
                       onChange={e => setName(e.target.value)}
                       error={duplicate} helperText={duplicate ? t.nameExists : ''}
                       margin="dense"/>
            {!randomMode && <SkillSelect className={classes.skill} value={skill} onChange={setSkill}/>}
            <Button className={classes.button} type="submit" variant="contained" color="primary"
                    disabled={!trimmed || duplicate} aria-label={t.add} title={t.add}>
                <AddIcon/>
            </Button>
        </form>
    );
}

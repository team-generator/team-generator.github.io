import React from 'react';
import {makeStyles} from '@material-ui/core/styles';
import Dialog from '@material-ui/core/Dialog';
import DialogTitle from '@material-ui/core/DialogTitle';
import DialogContent from '@material-ui/core/DialogContent';
import DialogActions from '@material-ui/core/DialogActions';
import TextField from '@material-ui/core/TextField';
import Button from '@material-ui/core/Button';
import SkillSelect from './SkillSelect';
import {capitalize} from './AddPlayerRow';
import {t} from '../i18n';

const useStyles = makeStyles(theme => ({
    content: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: `${theme.spacing(2)}px`,
        minWidth: 260,
    },
    skill: {
        marginTop: 24,
    },
}));

export default function EditPlayerDialog({player, otherNames, randomMode, onSave, onClose}) {
    const classes = useStyles();
    const [name, setName] = React.useState('');
    const [skill, setSkill] = React.useState(5);

    React.useEffect(() => {
        if (player) {
            setName(player.name);
            setSkill(player.ability);
        }
    }, [player]);

    const trimmed = name.trim();
    const duplicate = otherNames.some(n => n.toUpperCase() === trimmed.toUpperCase());

    function save(event) {
        event.preventDefault();
        if (!trimmed || duplicate) return;
        onSave({name: capitalize(trimmed), ability: skill});
    }

    return (
        <Dialog open={!!player} onClose={onClose} aria-labelledby="edit-player-title">
            <form onSubmit={save} noValidate autoComplete="off">
                <DialogTitle id="edit-player-title">{t.editPlayerTitle}</DialogTitle>
                <DialogContent className={classes.content}>
                    <TextField id="edit-player-name" autoFocus label={t.name} value={name} onChange={e => setName(e.target.value)}
                               error={duplicate} helperText={duplicate ? t.nameExists : ''} margin="normal"/>
                    {!randomMode && <SkillSelect className={classes.skill} value={skill} onChange={setSkill}/>}
                </DialogContent>
                <DialogActions>
                    <Button onClick={onClose} color="secondary">{t.cancel}</Button>
                    <Button type="submit" variant="outlined" color="secondary" disabled={!trimmed || duplicate}>
                        {t.edit}
                    </Button>
                </DialogActions>
            </form>
        </Dialog>
    );
}

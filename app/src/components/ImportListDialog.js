import React from 'react';
import {makeStyles} from '@material-ui/core/styles';
import Dialog from '@material-ui/core/Dialog';
import DialogTitle from '@material-ui/core/DialogTitle';
import DialogContent from '@material-ui/core/DialogContent';
import DialogContentText from '@material-ui/core/DialogContentText';
import DialogActions from '@material-ui/core/DialogActions';
import TextField from '@material-ui/core/TextField';
import Button from '@material-ui/core/Button';
import Checkbox from '@material-ui/core/Checkbox';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import Typography from '@material-ui/core/Typography';
import {parsePlayerList} from '../model/ParsePlayerList';
import {t} from '../i18n';

const useStyles = makeStyles(theme => ({
    summary: {
        marginTop: theme.spacing(1),
        color: theme.palette.text.secondary,
        minHeight: 20,
    },
}));

// Paste a list (e.g. the WhatsApp message with who's coming) and add it.
export default function ImportListDialog({open, existingNames, onClose, onImport}) {
    const classes = useStyles();
    const [text, setText] = React.useState('');
    const [onlyThese, setOnlyThese] = React.useState(true);

    React.useEffect(() => {
        if (open) setText('');
    }, [open]);

    const parsed = parsePlayerList(text);
    const existing = new Set(existingNames.map(n => n.toUpperCase()));
    const known = parsed.filter(p => existing.has(p.name.toUpperCase())).length;
    const fresh = parsed.length - known;

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs" aria-labelledby="import-title">
            <DialogTitle id="import-title">{t.importTitle}</DialogTitle>
            <DialogContent>
                <DialogContentText>{t.importHelp}</DialogContentText>
                <TextField
                    id="import-list"
                    label={t.importLabel}
                    placeholder={t.importPlaceholder}
                    value={text}
                    onChange={e => setText(e.target.value)}
                    multiline
                    rows={8}
                    fullWidth
                    variant="outlined"
                    autoFocus
                />
                <Typography variant="body2" className={classes.summary} aria-live="polite">
                    {parsed.length > 0 && t.importSummary(fresh, known)}
                </Typography>
                <FormControlLabel
                    control={<Checkbox checked={onlyThese} onChange={e => setOnlyThese(e.target.checked)}/>}
                    label={t.importOnlyThese}
                />
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose} color="secondary">{t.cancel}</Button>
                <Button variant="outlined" color="secondary" disabled={!parsed.length}
                        onClick={() => onImport(parsed, onlyThese)}>
                    {t.importAction(parsed.length)}
                </Button>
            </DialogActions>
        </Dialog>
    );
}

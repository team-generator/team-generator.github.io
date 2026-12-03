import React from 'react';
import {makeStyles} from '@material-ui/core/styles';
import Card from '@material-ui/core/Card';
import List from '@material-ui/core/List';
import ListItem from '@material-ui/core/ListItem';
import ListItemIcon from '@material-ui/core/ListItemIcon';
import ListItemText from '@material-ui/core/ListItemText';
import ListItemSecondaryAction from '@material-ui/core/ListItemSecondaryAction';
import Checkbox from '@material-ui/core/Checkbox';
import IconButton from '@material-ui/core/IconButton';
import Menu from '@material-ui/core/Menu';
import MenuItem from '@material-ui/core/MenuItem';
import Typography from '@material-ui/core/Typography';
import Divider from '@material-ui/core/Divider';
import MoreVertIcon from '@material-ui/icons/MoreVert';
import EditIcon from '@material-ui/icons/Edit';
import DeleteIcon from '@material-ui/icons/Delete';
import TeamSelect from './NativeSelects';
import AddPlayerRow from './AddPlayerRow';
import EditPlayerDialog from './EditPlayerDialog';
import PinIcon from './PinIcon';
import ImportListDialog from './ImportListDialog';
import PlaylistAddIcon from '@material-ui/icons/PlaylistAdd';
import {t} from '../i18n';

const useStyles = makeStyles(theme => ({
    titleRow: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: theme.spacing(1, 1, 0, 2),
    },
    selectAll: {
        display: 'flex',
        alignItems: 'center',
        padding: theme.spacing(0, 2, 0, 0.5),
        color: theme.palette.text.secondary,
    },
    row: {
        paddingRight: 168,
    },
    name: {
        display: 'inline-flex',
        alignItems: 'center',
    },
    pin: {
        fontSize: 16,
        color: '#689f38',
        marginRight: 4,
    },
    actions: {
        display: 'flex',
        alignItems: 'center',
    },
    empty: {
        padding: theme.spacing(3, 2),
        color: theme.palette.text.secondary,
    },
    menuIcon: {
        marginRight: theme.spacing(1.5),
        color: theme.palette.secondary.main,
    },
}));

export default function CheckList(props) {
    const classes = useStyles();
    const {players, checked, randomMode} = props;

    const [menu, setMenu] = React.useState(null); // {anchor, record}
    const [editing, setEditing] = React.useState(null); // record
    const [listMenu, setListMenu] = React.useState(null); // anchor
    const [importing, setImporting] = React.useState(false);

    const selected = checked.length;
    const total = players.length;

    function editPlayer(record) {
        setMenu(null);
        setEditing(record);
    }

    function deletePlayer(record) {
        setMenu(null);
        props.handleDelete(record);
    }

    return (
        <Card>
            <div className={classes.titleRow}>
                <Typography variant="h6" component="h2">{t.selectPlayers}</Typography>
                <IconButton aria-label={t.listOptions} aria-haspopup="true" onClick={e => setListMenu(e.currentTarget)}>
                    <MoreVertIcon/>
                </IconButton>
            </div>
            <Menu anchorEl={listMenu} open={!!listMenu} onClose={() => setListMenu(null)}>
                <MenuItem onClick={() => { setListMenu(null); setImporting(true); }}>
                    <PlaylistAddIcon fontSize="small" className={classes.menuIcon}/>{t.importMenu}
                </MenuItem>
            </Menu>
            <ImportListDialog open={importing} existingNames={players.map(r => r.player.name)}
                              onClose={() => setImporting(false)}
                              onImport={(parsed, onlyThese) => {
                                  props.handleImport(parsed, onlyThese);
                                  setImporting(false);
                              }}/>

            <AddPlayerRow names={players.map(r => r.player.name)} randomMode={randomMode} onAdd={props.handleAdd}/>

            {total > 0 && <>
                <Divider/>
                <label className={classes.selectAll}>
                    <Checkbox
                        onClick={props.handleToggleAll}
                        checked={selected === total}
                        indeterminate={selected !== total && selected !== 0}
                        inputProps={{'aria-label': t.selectAll}}
                    />
                    <Typography variant="body2">{t.playersSelected(selected, total)}</Typography>
                </label>
                <Divider/>
            </>}

            {total === 0
                ? <Typography variant="body2" className={classes.empty}>{t.emptyList}</Typography>
                : <List dense>
                    {players.map(record => {
                        const player = record.player;
                        const labelId = `player-${player.name}`;
                        const pinned = record.checked && record.teamNumber > 0;
                        return (
                            <ListItem key={player.name} className={classes.row} button
                                      onClick={() => props.handleToggle(record)}>
                                <ListItemIcon>
                                    <Checkbox edge="start" checked={record.checked} tabIndex={-1} disableRipple
                                              inputProps={{'aria-labelledby': labelId}}/>
                                </ListItemIcon>
                                <ListItemText id={labelId}
                                              primary={<span className={classes.name}>
                                                  {pinned && <PinIcon className={classes.pin} titleAccess={t.pinnedTo(record.teamNumber)}/>}
                                                  {player.name}
                                              </span>}
                                              secondary={randomMode ? null : t.skillOption(player.ability)}/>
                                <ListItemSecondaryAction className={classes.actions}>
                                    <TeamSelect record={record} teamsQuantity={props.teamsQuantity}
                                                handleTeamSelectionChange={props.handleTeamSelectionChange}/>
                                    <IconButton edge="end" aria-label={t.moreOptions(player.name)} aria-haspopup="true"
                                                onClick={e => setMenu({anchor: e.currentTarget, record})}>
                                        <MoreVertIcon/>
                                    </IconButton>
                                </ListItemSecondaryAction>
                            </ListItem>
                        );
                    })}
                </List>}

            <Menu anchorEl={menu && menu.anchor} open={!!menu} onClose={() => setMenu(null)}>
                <MenuItem onClick={() => editPlayer(menu.record)}>
                    <EditIcon fontSize="small" className={classes.menuIcon}/>{t.editAria}
                </MenuItem>
                <MenuItem onClick={() => deletePlayer(menu.record)}>
                    <DeleteIcon fontSize="small" className={classes.menuIcon}/>{t.deleteAria}
                </MenuItem>
            </Menu>

            <EditPlayerDialog
                player={editing && editing.player}
                otherNames={players.filter(r => r !== editing).map(r => r.player.name)}
                randomMode={randomMode}
                onClose={() => setEditing(null)}
                onSave={player => {
                    props.handleEdit(editing, player);
                    setEditing(null);
                }}/>
        </Card>
    );
}

import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import List from '@material-ui/core/List';
import ListSubheader from '@material-ui/core/ListSubheader';
import Typography from "@material-ui/core/Typography";
import Box from "@material-ui/core/Box";
import {Card} from "@material-ui/core";
import {t} from "../i18n";
import Button from "@material-ui/core/Button";
import ShareIcon from "@material-ui/icons/Share";
import Chip from "@material-ui/core/Chip";
import PinIcon from "./PinIcon";

const useStyles = makeStyles(theme => ({
    root: {
        width: '100%',
   //     maxWidth: 360,
   //     backgroundColor: theme.palette.background.paper,
        position: 'relative',
        overflow: 'auto',
        maxHeight: 600,
    },
    listSection: {
        backgroundColor: 'inherit',
        paddingTop: 2,

    },
    ul: {
        backgroundColor: 'inherit',
        padding: 0,
    },
    listHeader: {
        backgroundColor:theme.palette.secondary.main,
        color:theme.palette.secondary.contrastText,
       // backgroundColor: theme.palette.background.paper,
    },
    teamsTitle:{
        paddingTop: 15,

    },
    shareButton: {
        marginTop: theme.spacing(2),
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
    },
    pinIcon: {
        color: '#689f38',
        fontSize: 18,
    },
    shareIcon: {
        marginRight: theme.spacing(1),
        fontSize: 20,
    },

}));

export default function TeamsList(props) {
    const classes = useStyles();

    let teamsTitle = props.teams && props.teams.length? t.teams: '';
    return (
        <div>
        <Typography variant="h6"  gutterBottom className={classes.teamsTitle}  id="teams">
            {teamsTitle}
        </Typography >
        <List className={classes.root} subheader={<li />}>
            {props.teams.map((aTeam,sectionId) => (
                <li key={`section-${sectionId}`} className={classes.listSection}>
                    <Card>

                    <ul className={classes.ul}>
                        <ListSubheader  className={classes.listHeader}>{props.showAbility === false ? t.teamName(sectionId+1) : t.teamHeader(sectionId+1, aTeam.ability())}</ListSubheader>
                    </ul>
                    <ul className={classes.chips}>
                        {aTeam.players.map(item => {
                            const pinned = (props.pinned || []).indexOf(item.name) !== -1;
                            return (
                                <li key={`${sectionId}-${item.name}`}>
                                    <Chip
                                        className={pinned ? classes.pinnedChip : undefined}
                                        icon={pinned ? <PinIcon className={classes.pinIcon} titleAccess={t.pinnedTo(sectionId + 1)}/> : undefined}
                                        label={<>{item.name}{props.showAbility !== false && <span className={classes.skill}>{item.ability}</span>}</>}
                                    />
                                </li>
                            );
                        })}
                    </ul>
                    </Card>
                </li>
            ))}
        </List>
        {props.teams && props.teams.length > 0 && props.onShare && (
            <Button variant="outlined" color="secondary" onClick={props.onShare} className={classes.shareButton}>
                <ShareIcon className={classes.shareIcon}/>
                {t.shareTeams}
            </Button>
        )}
        </div>
    );
}
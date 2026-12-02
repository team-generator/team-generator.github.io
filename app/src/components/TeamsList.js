import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import List from '@material-ui/core/List';
import ListItem from '@material-ui/core/ListItem';
import ListItemText from '@material-ui/core/ListItemText';
import ListSubheader from '@material-ui/core/ListSubheader';
import Typography from "@material-ui/core/Typography";
import Box from "@material-ui/core/Box";
import {Card} from "@material-ui/core";
import {t} from "../i18n";
import Button from "@material-ui/core/Button";
import ShareIcon from "@material-ui/icons/Share";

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
        marginBottom: theme.spacing(1),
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
        {props.teams && props.teams.length > 0 && props.onShare && (
            <Button variant="outlined" color="secondary" onClick={props.onShare} className={classes.shareButton}>
                <ShareIcon className={classes.shareIcon}/>
                {t.shareTeams}
            </Button>
        )}
        <List className={classes.root} subheader={<li />}>
            {props.teams.map((aTeam,sectionId) => (
                <li key={`section-${sectionId}`} className={classes.listSection}>
                    <Card>

                    <ul className={classes.ul}>
                        <ListSubheader  className={classes.listHeader}>{props.showAbility === false ? t.teamName(sectionId+1) : t.teamHeader(sectionId+1, aTeam.ability())}</ListSubheader>
                        {aTeam.players.map(item => (
                            <ListItem key={`${sectionId}-${item.name}`}>
                                <ListItemText primary={`${item.name}`} />
                            </ListItem>
                        ))}
                    </ul>
                    </Card>
                </li>
            ))}
        </List>
        </div>
    );
}
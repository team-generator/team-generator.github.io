import * as React from "react";
import Box from "@material-ui/core/Box";
import Button from "@material-ui/core/Button";
import Container from "@material-ui/core/Container";
import CssBaseline from "@material-ui/core/CssBaseline";
import Typography from "@material-ui/core/Typography";
import ButtonAppBar from "./components/AppBar";
import CheckList from "./components/CheckList";
import TeamsList from "./components/TeamsList";
import StickyFooter from "./components/Footer";
import ModeToggle from "./components/ModeToggle";
import GenerateBar, {GENERATE_BAR_HEIGHT, MAX_TEAMS, MIN_TEAMS} from "./components/GenerateBar";
import generateTeams, {Team} from './model/TeamGenerator';
import {DEFAULT_SKILL} from './components/SkillSelect';
import {shuffle, withEqualAbility} from "./model/RandomMode";
import {formatTeamsText} from "./model/ShareText";
import {shareText} from "./share";
import {appUrl, lang, t} from "./i18n";

const byName = (a, b) => a.player.name.localeCompare(b.player.name, lang, {sensitivity: 'base'});

class MainPanel extends React.Component {

    constructor(props) {
        super(props);

        this.state = {
            playersCheckList: readPlayers(),
            teams: [],
            teamsNumber: 2,
            teamsRandom: false,
            teamsPinned: [],
            randomMode: readRandomMode(),
            userId: null,
        };
    }

    handleRandomModeChange(randomMode) {
        this.setState({randomMode});
        try {
            localStorage.setItem("randomMode", JSON.stringify(randomMode));
        } catch (e) {
            // storage unavailable: the toggle still works for this visit
        }
    }

    updateUserId(id) {
        this.setState({userId: id});
    }

    // A pin to a team that no longer exists is dropped, so the select and the
    // generator agree.
    handleChangeTeamsNumber(number) {
        const teamsNumber = Math.max(MIN_TEAMS, Math.min(MAX_TEAMS, number));
        this.setState({teamsNumber});
        if (this.state.playersCheckList.some(r => r.teamNumber > teamsNumber)) {
            this.updatePlayersChecklist(this.state.playersCheckList.map(r =>
                r.teamNumber > teamsNumber ? {...r, teamNumber: 0} : r));
        }
    }

    handleAdd(player) {
        this.updatePlayersChecklist(this.state.playersCheckList.concat({player, checked: true, teamNumber: 0}));
    }

    // Players already on the list keep their record (and pin); a skill in the
    // pasted list replaces theirs. With `onlyThese`, everyone else is unticked.
    handleImport(parsed, onlyThese) {
        const byKey = new Map(parsed.map(p => [p.name.toUpperCase(), p]));
        const updated = this.state.playersCheckList.map(r => {
            const match = byKey.get(r.player.name.toUpperCase());
            if (!match) return onlyThese ? {...r, checked: false} : r;
            byKey.delete(r.player.name.toUpperCase());
            const player = match.ability === null ? r.player : {...r.player, ability: match.ability};
            return {...r, player, checked: true};
        });
        const added = [...byKey.values()].map(p => ({
            player: {name: p.name, ability: p.ability === null ? DEFAULT_SKILL : p.ability},
            checked: true,
            teamNumber: 0,
        }));
        this.updatePlayersChecklist(updated.concat(added));
        this.props.useSnackbar(t.importDone(parsed.length), {variant: 'success'});
    }

    // Manual tweak after generating: move one player to another team.
    movePlayer(player, from, to) {
        const teams = this.state.teams.map((team, i) => {
            if (i === from) return new Team(team.players.filter(p => p !== player));
            if (i === to) return new Team(team.players.concat(player));
            return team;
        });
        // Moved by hand, so the pin no longer describes where they are.
        const teamsPinned = this.state.teamsPinned.filter(name => name !== player.name);
        this.setState({teams, teamsPinned});
    }

    handleDelete(record) {
        this.updatePlayersChecklist(this.state.playersCheckList.filter(r => r !== record));
        const key = this.props.useSnackbar(t.playerDeleted(record.player.name), {
            action: <Button color="inherit" size="small" onClick={() => {
                this.updatePlayersChecklist(this.state.playersCheckList.concat(record));
                if (this.props.closeSnackbar) this.props.closeSnackbar(key);
            }}>{t.undo}</Button>,
        });
    }

    handleEdit(record, player) {
        this.updatePlayersChecklist(this.state.playersCheckList.map(r => r === record ? {...r, player} : r));
    }

    handleToggle(record) {
        this.updatePlayersChecklist(this.state.playersCheckList.map(r =>
            r === record ? {...r, checked: !r.checked} : r));
    }

    handleToggleAll = () => {
        const all = this.getSelectedRecords().length === this.state.playersCheckList.length;
        this.updatePlayersChecklist(this.state.playersCheckList.map(r => ({...r, checked: !all})));
    }

    handleTeamSelectionChange = player => event => {
        const teamNumber = parseInt(event.target.value, 10);
        this.updatePlayersChecklist(this.state.playersCheckList.map(r =>
            r.player === player ? {...r, teamNumber} : r));
    };

    updatePlayersChecklist(list) {
        const sorted = list.slice().sort(byName);
        this.setState({playersCheckList: sorted});
        try {
            localStorage.setItem("players", JSON.stringify(sorted));
        } catch (e) {
            // storage unavailable: the list still works for this visit
        }
    }

    generateTeams() {
        let checkedPlayers = shuffle(this.getSelectedPlayers());
        const quantity = this.state.teamsNumber;
        let groups = new Array(quantity).fill(0).map(
            (v, i) => this.getSelectedRecords().filter(r => r.teamNumber === i + 1).map(r => r.player));

        // Random mode: everyone counts as 5, so every split is equally balanced
        // and the shuffle decides. Copies keep the real abilities untouched.
        const randomMode = this.state.randomMode;
        if (randomMode) {
            ({players: checkedPlayers, groups} = withEqualAbility(checkedPlayers, groups));
        }

        const teams = generateTeams(checkedPlayers, quantity, groups);
        const teamsPinned = this.getSelectedRecords()
            .filter(r => r.teamNumber > 0 && r.teamNumber <= quantity).map(r => r.player.name);

        this.setState({teams, teamsRandom: randomMode, teamsPinned}, () => {
            const results = document.getElementById('teams');
            if (results) results.scrollIntoView({behavior: 'smooth', block: 'start'});
        });
    }

    async shareTeams() {
        const text = formatTeamsText(this.state.teams, t, window.location.origin + appUrl(lang));
        try {
            const result = await shareText(text);
            if (result === 'copied') this.props.useSnackbar(t.teamsCopied, {variant: 'success'});
        } catch (e) {
            this.props.useSnackbar(t.shareFailed, {variant: 'error'});
        }
    }

    render() {
        const players = this.state.playersCheckList;
        const checked = this.getSelectedPlayers();
        const randomMode = this.state.randomMode;

        return (
            <Box display="flex" flexDirection="column" minHeight="100vh" pb={`${GENERATE_BAR_HEIGHT}px`}>
                <CssBaseline/>
                <header>
                    <ButtonAppBar title={t.appTitle} onUpdateUserId={this.updateUserId.bind(this)}
                                  savePlayersLocal={() => this.props.useSnackbar(t.playersSavedLocally)}/>
                </header>

                <Container maxWidth="sm" component="main" style={{flexGrow: 1}}>
                    <Typography variant="subtitle1" color="textSecondary" gutterBottom>
                        {t.subtitle}
                    </Typography>

                    {/* First control on the page: people who only want a random
                        draw should see it before the skill fields. */}
                    <Box mb={2}>
                        <ModeToggle randomMode={randomMode} onChange={this.handleRandomModeChange.bind(this)}/>
                    </Box>

                    <CheckList players={players} checked={checked} teamsQuantity={this.state.teamsNumber}
                               randomMode={randomMode}
                               handleAdd={this.handleAdd.bind(this)}
                               handleImport={this.handleImport.bind(this)}
                               handleEdit={this.handleEdit.bind(this)}
                               handleDelete={this.handleDelete.bind(this)}
                               handleToggle={this.handleToggle.bind(this)}
                               handleToggleAll={this.handleToggleAll}
                               handleTeamSelectionChange={this.handleTeamSelectionChange}/>

                    <TeamsList teams={this.state.teams} showAbility={!this.state.teamsRandom}
                               pinned={this.state.teamsPinned}
                               onMove={this.movePlayer.bind(this)}
                               onShare={this.shareTeams.bind(this)}/>
                </Container>

                <StickyFooter/>

                <GenerateBar teamsNumber={this.state.teamsNumber}
                             onTeamsNumberChange={this.handleChangeTeamsNumber.bind(this)}
                             selectedCount={checked.length}
                             onGenerate={this.generateTeams.bind(this)}/>
            </Box>
        );
    }

    getSelectedPlayers() {
        return this.getSelectedRecords().map(r => r.player);
    }

    getSelectedRecords() {
        return this.state.playersCheckList.filter(r => r.checked);
    }
}

function readPlayers() {
    try {
        const list = JSON.parse(localStorage.getItem("players")) || [];
        return list.map(r => ({...r, teamNumber: r.teamNumber || 0})).sort(byName);
    } catch (e) {
        return [];
    }
}

function readRandomMode() {
    try {
        return JSON.parse(localStorage.getItem("randomMode")) === true;
    } catch (e) {
        return false;
    }
}

export default MainPanel;

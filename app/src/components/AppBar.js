import React, {useState} from 'react';
import {makeStyles} from '@material-ui/core/styles';
import AppBar from '@material-ui/core/AppBar';
import Toolbar from '@material-ui/core/Toolbar';
import Typography from '@material-ui/core/Typography';
import IconButton from '@material-ui/core/IconButton';
import FacebookLogin from 'react-facebook-login';
import {Person} from "@material-ui/icons";
import Modal from "@material-ui/core/Modal";
import {Box, Container, Paper} from "@material-ui/core";
import Button from "@material-ui/core/Button";
import Tooltip from "@material-ui/core/Tooltip";
import MenuDrawer from "./MenuDrawer";
import {appUrl, lang, LANGS, t} from "../i18n";

// The Facebook login is hidden until there is a reason to sign in
// (e.g. lists synced across devices). Set to true to bring it back.
const SHOW_LOGIN = false;

const useStyles = makeStyles(theme => ({
    root: {
        flexGrow: 1,
        marginBottom:theme.spacing(2),
    },
    menuButton: {
        marginRight: theme.spacing(2),
    },
    title: {
        flexGrow: 1,
        color:theme.palette.primary.contrastText,
    },
    userName:{
        marginRight: theme.spacing(2),
    },
    loginModal:{
        paddingTop:"10%",
        paddingLeft:"20%",
        paddingRight:"20%",
        outline: 0,
    } ,
    loginPaper:{
        padding:theme.spacing(1),
    },
    langSwitch: {
        display: 'flex',
        border: '1px solid rgba(255,255,255,.6)',
        borderRadius: 16,
        overflow: 'hidden',
    },
    langButton: {
        minWidth: 40,
        padding: '2px 10px',
        borderRadius: 0,
        color: 'inherit',
        fontSize: 13,
    },
    langActive: {
        backgroundColor: 'rgba(0,0,0,.2)',
        fontWeight: 700,
    },

}));
const dummyUser = {userId:"2123131",picture:{data:{url:process.env.PUBLIC_URL + "/favicon.ico"}, height:50, width:50}};

export default function ButtonAppBar(props) {
    const classes = useStyles();

    const [user, setUser] = React.useState(false);
    const [open,setOpen] = useState(false)

    const responseFacebook = (response) => {
        console.log(response);
        setUser(response);
        props.onUpdateUserId(response.userID);
        setOpen(false)
    }
    const responseFacebookDummy = () => {
        let response = dummyUser;
        setUser(response);
        props.onUpdateUserId(response.userID);
    }

    return (
        <div className={classes.root}>
            <AppBar position="static">
                <Toolbar>
                   {/* <IconButton edge="start" className={classes.menuButton} color="inherit" aria-label="Menu">
                        <MenuIcon />
                    </IconButton>*/}
                    <Typography edge="start" variant="h6" className={classes.title}>
                        {props.title}
                    </Typography>

                    <LangSwitch/>

                    {SHOW_LOGIN && (user ? <UserScreen user={user} logOut={()=>setUser(false)} savePlayersLocal={props.savePlayersLocal}/> :
                   <LoginButton setOpen={setOpen}/>
                   )}
                </Toolbar>
            </AppBar>
            <Modal className={classes.loginModal} open={open} onClose={()=>setOpen(false)} aria-labelledby="select login mode" aria-describedby="modal-description">
                <Box alignContent="center" >

                <Container maxWidth="xs">
                    <Paper className={classes.loginPaper}>
                        <Typography edge="start" variant="subtitle1" align="center" >
                            {t.loginPrompt}
                        </Typography>
                        <Box alignContent="center" p="100" >
                        <FacebookLogin
                    appId="369937723697248" //APP ID NOT CREATED YET
                    fields="name,picture"
                    //scope="user_friends"
                    callback={responseFacebook}
                    icon="fa-facebook" //  render={renderProps => (//      <Box alignContent="center" m={1} >//      <Button onClick={renderProps.onClick}  variant="contained"//              color="inherit"//              size="medium">//      <IconButton edge="end" aria-label="delete"  >//          <FacebookIcon color="inherit"/>//      </IconButton>//              Continuar con Facebook//      </Button>//      </Box>//  )}
                />
                        </Box>

                        </Paper>
                </Container>

                </Box>
            </Modal>

        </div>
    );
}

function LangSwitch() {
    const classes = useStyles();
    return (
        <nav className={classes.langSwitch} aria-label={t.language}>
            {LANGS.map(l => (
                <Button key={l} href={appUrl(l)} hrefLang={l} lang={l}
                        aria-current={l === lang ? 'true' : undefined}
                        className={`${classes.langButton} ${l === lang ? classes.langActive : ''}`}>
                    {l.toUpperCase()}
                </Button>
            ))}
        </nav>
    );
}

function LoginButton({setOpen}) {

    return (<>

        <IconButton edge="end" aria-label="delete" onClick={()=>setOpen(true)}>
            <Person color="secondary"/>
        </IconButton>
    </>)
}

const UserScreen = ({user,logOut,savePlayersLocal}) => {
    let picture = user.picture;
    let classes = useStyles();
    if (!picture)
        return <div/>

    return (
        <>
            <h5 className={classes.userName}> {user.name}  </h5>
            <MenuDrawer  logOut={logOut} savePlayersLocal={savePlayersLocal} trigger={
                    <img src={user.picture.data.url} height={user.picture.height} width={user.picture.width}
                         alt="avatar" />
            } />
        </>
    );
}

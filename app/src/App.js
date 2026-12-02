import React from 'react';
import './App.css';
import teal from '@material-ui/core/colors/teal';
import green from '@material-ui/core/colors/lightGreen';
import {createMuiTheme} from "@material-ui/core";
import { ThemeProvider } from '@material-ui/styles';
import Typography from "@material-ui/core/Typography";
import MainPanel from './MainPanel';
import CssBaseline from "@material-ui/core/CssBaseline";
import { SnackbarProvider, useSnackbar } from 'notistack';
import Button from "@material-ui/core/Button";
import {t} from './i18n';
import {applyUpdate, onUpdateAvailable} from './swUpdate';
import {makeStyles} from '@material-ui/core/styles';
import {GENERATE_BAR_HEIGHT} from './components/GenerateBar';

// Snackbars sit above the fixed "Generate" bar instead of covering it.
const aboveGenerateBar = `calc(${GENERATE_BAR_HEIGHT + 8}px + env(safe-area-inset-bottom)) !important`;
const useSnackbarStyles = makeStyles({
    bottom: {bottom: aboveGenerateBar},
});

const theme = createMuiTheme({
    palette: {
        /*primary: {
            main: '#aeea00',// green #1B5E20
            contrastText: '#ffffff',
        },*/
        primary:green,
        secondary: {
            main: '#00685b',// teal
          //  contrastText: '#ffffff',
        },
       // type: 'dark',
      //  contrastText: '#ffcc00',
        contrastThreshold: 3,
    },
    status: {
        danger: 'orange',
    },
});

function App() {
    const snackbarClasses = useSnackbarStyles();
    return (
        <ThemeProvider theme={theme}>
            <SnackbarProvider maxSnack={3} classes={{
                containerAnchorOriginBottomLeft: snackbarClasses.bottom,
                containerAnchorOriginBottomCenter: snackbarClasses.bottom,
                containerAnchorOriginBottomRight: snackbarClasses.bottom,
            }}>
                <AppWrapper />
            </SnackbarProvider>
        </ThemeProvider>
    );
}
const AppWrapper = ()=>{
    const { enqueueSnackbar, closeSnackbar } = useSnackbar();

    React.useEffect(() => onUpdateAvailable(registration => {
        enqueueSnackbar(t.updateAvailable, {
            variant: 'info',
            persist: true,
            preventDuplicate: true,
            action: <Button color="inherit" size="small" onClick={() => applyUpdate(registration)}>{t.updateNow}</Button>,
        });
    }), [enqueueSnackbar]);

    return  <MainPanel useSnackbar={enqueueSnackbar} closeSnackbar={closeSnackbar}/>
}

export default App;

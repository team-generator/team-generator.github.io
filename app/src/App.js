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
    return (
        <ThemeProvider theme={theme}>
            <SnackbarProvider maxSnack={3}>
                <AppWrapper />
            </SnackbarProvider>
        </ThemeProvider>
    );
}
const AppWrapper = ()=>{
    const { enqueueSnackbar } = useSnackbar();

    React.useEffect(() => onUpdateAvailable(registration => {
        enqueueSnackbar(t.updateAvailable, {
            variant: 'info',
            persist: true,
            preventDuplicate: true,
            action: <Button color="inherit" size="small" onClick={() => applyUpdate(registration)}>{t.updateNow}</Button>,
        });
    }), [enqueueSnackbar]);

    return  <MainPanel useSnackbar={enqueueSnackbar}/>
}

export default App;

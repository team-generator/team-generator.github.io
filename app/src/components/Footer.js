import React from 'react';
import {makeStyles} from '@material-ui/core/styles';
import Container from '@material-ui/core/Container';
import Link from '@material-ui/core/Link';
import Typography from '@material-ui/core/Typography';
import {lang, landingUrl, t} from "../i18n";

const useStyles = makeStyles(theme => ({
    footer: {
        marginTop: theme.spacing(6),
        padding: theme.spacing(2, 0),
        borderTop: `1px solid ${theme.palette.divider}`,
        color: theme.palette.text.secondary,
    },
    row: {
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: theme.spacing(1, 2),
    },
}));

export default function StickyFooter() {
    const classes = useStyles();
    return (
        <footer className={classes.footer}>
            <Container maxWidth="sm" className={classes.row}>
                <Typography variant="body2">
                    <Link color="secondary" href={landingUrl(lang)}>{t.howItWorks}</Link>
                </Typography>
                <Typography variant="caption">
                    {t.createdBy}<Link color="inherit" href="https://material-ui.com/">Material-UI</Link>
                    {` · v ${(process.env.REACT_APP_VERSION || 'dev').slice(0, 7)}`}
                </Typography>
            </Container>
        </footer>
    );
}

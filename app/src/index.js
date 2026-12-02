import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';
import App from './App';
import * as serviceWorker from './serviceWorker';
import {applyDocumentLang, redirectToLangParam} from './i18n';
import {notifyUpdate} from './swUpdate';

if (!redirectToLangParam()) {
    applyDocumentLang();
    ReactDOM.render(<App />, document.getElementById('root'));
}

// When a new version is deployed, the new service worker waits until the user
// accepts the update (see swUpdate.js and the snackbar in App.js).
serviceWorker.register({onUpdate: notifyUpdate});

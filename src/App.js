import React from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.css';
import { MuiThemeProvider, createMuiTheme } from '@material-ui/core/styles';

import Store from './store';
import { COLOR_MAIN, COLOR_RED } from './constants';
import Router from "./Router";
import middlewares from './middleware';

middlewares();

const theme = createMuiTheme({
    palette: {
        primary: {
            main: COLOR_MAIN,
            text: 'white',
        },
        secondary: {
            main: COLOR_RED,
            text: 'white',
        }
      }
    },
);

function App(props) {
    return (
        <MuiThemeProvider theme={theme}>
            <Store>
                <Router />
            </Store>
        </MuiThemeProvider>
    );
}

export default App;

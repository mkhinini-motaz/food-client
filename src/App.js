import React from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.css';
import { MuiThemeProvider, createMuiTheme } from '@material-ui/core/styles';
import { Route, BrowserRouter } from 'react-router-dom';

import Store from './store';
import { COLOR_MAIN, COLOR_RED } from './constants';
import Layout from "./layout/Layout";
import Home from "./pages/client/Home";
import Cart from "./pages/client/Cart";
import CategoryShow from "./pages/client/category/CategoryShow";
import Login from "./pages/client/auth/Login";
import Profile from "./pages/client/auth/Profile";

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
            <BrowserRouter>
                <Route exact path="/" component={(props) => <Layout><Home /></Layout>} />
                <Route exact path="/category/:categoryId/product" component={(props) => <Layout><CategoryShow categoryId={props.match.params.categoryId} /></Layout>} />
                <Route exact path="/cart" component={(props) => <Layout><Cart /></Layout>} />
                <Route exact path="/login" component={(props) => <Layout><Login /></Layout>} />
                <Route exact path="/profile" component={(props) => <Layout><Profile /></Layout>} />
            </BrowserRouter>
        </Store>

    </MuiThemeProvider>
  );
}

export default App;

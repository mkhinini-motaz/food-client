import React from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.css';
import { MuiThemeProvider, createMuiTheme } from '@material-ui/core/styles';
import { Route, BrowserRouter } from 'react-router-dom';
import { createStore, applyMiddleware } from  'redux';
import { persistStore, persistReducer } from 'redux-persist';
import { PersistGate } from 'redux-persist/integration/react';
import storage from 'redux-persist/lib/storage'
import { Provider } from 'react-redux';
import ReduxThunk from 'redux-thunk';


import { COLOR_MAIN } from './constants'
import reducers from './reducers'
import Layout from "./layout/Layout";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import CategoryShow from "./pages/category/CategoryShow";

const theme = createMuiTheme({
    palette: {
        primary: {
            main: COLOR_MAIN,
            text: 'white'
        }
      }
    },
);

const persistStoreConfig = {
    key: 'root',
    storage,
    whitelist: [ 'CartReducer' ]
};

function App(props) {
    const persistedReducer = persistReducer(persistStoreConfig, reducers)
    const store = createStore(persistedReducer, applyMiddleware(ReduxThunk));
    const persistor = persistStore(store);

  return (
    <MuiThemeProvider theme={theme}>
        <PersistGate loading={null} persistor={persistor}>
            <Provider className="App" store={store}>
                <BrowserRouter>
                    <Route exact path="/" component={(props) => <Layout><Home /></Layout>} />
                    <Route exact path="/category/:categoryId/product" component={(props) => <Layout><CategoryShow categoryId={props.match.params.categoryId} /></Layout>} />
                    <Route exact path="/cart" component={(props) => <Layout><Cart /></Layout>} />
                </BrowserRouter>
            </Provider>
        </PersistGate>
    </MuiThemeProvider>
  );
}

export default App;

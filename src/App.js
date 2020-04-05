import React from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.css';
import { Route, BrowserRouter as Router } from 'react-router-dom';
import { createStore, applyMiddleware } from  'redux'
import { Provider } from 'react-redux'
import ReduxThunk from 'redux-thunk';

import reducers from './reducers'
import Layout from "./layout/Layout";
import Home from "./pages/Home";
import About from "./pages/About";

function App() {
  return (
    <Provider className="App" store={createStore(reducers, applyMiddleware(ReduxThunk))}>
        <Router>
            <Route exact path="/" component={() => <Layout><Home /></Layout>} />
            <Route exact path="/about" component={() => <Layout><About /></Layout>} />
        </Router>
    </Provider>
  );
}

export default App;

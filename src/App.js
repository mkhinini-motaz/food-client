import React from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.css';
import { Route, BrowserRouter } from 'react-router-dom';
import { createStore, applyMiddleware } from  'redux'
import { Provider } from 'react-redux'
import ReduxThunk from 'redux-thunk';

import reducers from './reducers'
import Layout from "./layout/Layout";
import Home from "./pages/Home";
import CategoryShow from "./pages/category/CategoryShow";

function App(props) {
  return (
    <Provider className="App" store={createStore(reducers, applyMiddleware(ReduxThunk))}>
        <BrowserRouter>
            <Route exact path="/" component={(props) => <Layout><Home /></Layout>} />
            <Route exact path="/category/:categoryId/product" component={(props) => <Layout><CategoryShow categoryId={props.match.params.categoryId} /></Layout>} />
        </BrowserRouter>
    </Provider>
  );
}

export default App;

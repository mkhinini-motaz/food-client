import React from 'react';
import { useSelector } from 'react-redux';
import { Route, BrowserRouter, Redirect, useParams } from 'react-router-dom';

import Layout from "./layout/Layout";
import Home from "./pages/client/Home";
import Cart from "./pages/client/Cart";
import CategoryShow from "./pages/client/category/CategoryShow";
import Login from "./pages/client/auth/Login";
import Profile from "./pages/client/auth/Profile";

function clientRoutes(authClient, routeParams) {
    const routes = [
        <Route key="client-route-home" exact path="/" >
            <Layout><Home /></Layout>
        </Route>,
        <Route key="client-route-category-show" exact
               path="/category/:categoryId/product"
               component={(props) => <Layout><CategoryShow categoryId={props.match.params.categoryId} /></Layout>}
        >

        </Route>,
        <Route key="client-route-cart" exact path="/cart" >
            <Layout><Cart /></Layout>
        </Route>,
        <Route key="client-route-profile" exact path="/profile" >
            {authClient.id ?
                <Layout><Profile /></Layout> :
                <Redirect to="/login" />
            }
        </Route>,
        <Route key="client-route-login" exact path="/login" >
            {authClient.id ?
                <Redirect to="/profile" /> :
                <Layout><Login /></Layout>
            }
        </Route>,
    ];

    return routes;
}

function Router(props) {
    console.log({props})
    let authClient = useSelector(state => state.AuthReducer.authClient);

    return (
        <BrowserRouter>
            {clientRoutes(authClient)}
        </BrowserRouter>
    );
}

export default Router;

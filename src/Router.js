import React from 'react';
import { useSelector } from 'react-redux';
import { Route, BrowserRouter, Redirect, } from 'react-router-dom';

import Layout from "./layout/Layout";
import Home from "./pages/client/Home";
import Cart from "./pages/client/Cart";
import Login from "./pages/client/auth/Login";
import Profile from "./pages/client/auth/Profile";
import Register from "./pages/client/auth/Register";
import LoyaltyProgram from "./pages/client/LoyaltyProgram";
import About from "./pages/client/About";
import MenuPage1 from "./pages/client/menu/MenuPage1";
import MenuPage2 from "./pages/client/menu/MenuPage2";
import MenuLayout from "./layout/MenuLayout";
import ResetPasswordPage from "./pages/client/auth/ResetPasswordPage";
import Orders from "./pages/client/order/Orders";
import Categories from "./pages/client/category/Categories";

function Router(props) {
    let authClient   = useSelector(state => state.AuthReducer.authClient);
    let authShopUser = useSelector(state => state.AuthReducer.authShopUser);

    return (
        <BrowserRouter>
            {clientRoutes(authClient)}
            {shopUserRoutes(authShopUser)}
        </BrowserRouter>
    );
}

/**
 *
 * @param {object} authClient
 * @returns {array}
 */
function clientRoutes(authClient) {
    const clientIsAuthenticated = !! localStorage.getItem('client_access_token');

    return [
        <Route key="client-route-home" exact path="/" >
            <Layout><Home /></Layout>
        </Route>,

        <Route key="client-route-cart" exact path="/cart" >
            <Layout><Cart /></Layout>
        </Route>,

        <Route key="client-route-shop-show" exact
               path="/shop/:shopId"
               component={(props) => <Layout><Categories shopId={props.match.params.shopId} /></Layout>}
        />,

        <Route key="client-route-profile" exact path="/profile" >
            {clientIsAuthenticated ?
                <Layout><Profile /></Layout> :
                <Redirect to="/login" />
            }
        </Route>,

        <Route key="client-route-order" exact path="/order" >
            {clientIsAuthenticated ?
                <Layout><Orders /></Layout> :
                <Redirect to="/login" />
            }
        </Route>,

        <Route key="client-route-login" exact path="/login" >
            {clientIsAuthenticated ?
                <Redirect to="/" /> :
                <Layout><Login /></Layout>
            }
        </Route>,

        <Route key="client-route-register" exact
               path="/register/:inviteCode?"
               component={(props) => clientIsAuthenticated ?
                   <Redirect to="/profile" /> :
                   <Layout><Register inviteCode={props.match.params.inviteCode} /></Layout>
               }
        />,

        <Route key="client-route-password-reset" exact
               path="/password/:phone?"
               component={(props) => clientIsAuthenticated ?
                   <Redirect to="/profile" /> :
                   <Layout><ResetPasswordPage phone={props.match.params.phone} /></Layout>
               }
        />,

        <Route key="client-route-loyalty-program" exact
               path="/loyalty"
               component={(props) => ! clientIsAuthenticated ?
                   <Redirect to="/login" /> :
                   <Layout><LoyaltyProgram /></Layout>
               }
        />,

        <Route key="client-route-about" exact path="/about" >
            <Layout><About /></Layout>
        </Route>,

        <Route key="client-route-menu-page1" exact path="/menu/1" >
            <MenuLayout><MenuPage1 /></MenuLayout>
        </Route>,

        <Route key="client-route-menu-page2" exact path="/menu/2" >
            <MenuLayout><MenuPage2 /></MenuLayout>
        </Route>,
    ];
}

/**
 *
 * @param {object} authShopUser
 * @returns {array}
 */
function shopUserRoutes(authShopUser) {
    const shopUserIsAuthenticated = !!localStorage.getItem('shop_user_access_token') && !!authShopUser.id;

    const routes = [
        <Route key="client-route-login" exact path="/shop/login" >
            {shopUserIsAuthenticated ?
                <Redirect to="/shop/profile" /> :
                <Layout><Login /></Layout>
            }
        </Route>,
    ];

    return routes;
}

export default Router;

import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux'
import { Badge, Button, IconButton, MenuItem } from '@material-ui/core';
import PersonIcon from '@material-ui/icons/Person';
import ExitToAppIcon from '@material-ui/icons/ExitToApp';
import ShoppingCartOutlinedIcon from '@material-ui/icons/ShoppingCartOutlined';

import { attemptClientLogout } from '../store/actions'
import { APPBAR_LOGIN_BUTTON_BG_COLOR, APPBAR_LOGIN_BUTTON_COLOR, APPBAR_LOGOUT_BUTTON_BG_COLOR, APPBAR_LOGOUT_BUTTON_COLOR } from '../constants';
import BackToTop from '../components/common/BackToTop'
import I18nSelect from '../components/common/I18nSelect'
import Translate from '../components/common/Translate'

export default function AppBar(props) {
    const dispatch     = useDispatch();
    const authClient   = useSelector(state => state.AuthReducer.authClient);
    const clientIsAuthenticated = !!localStorage.getItem('client_access_token') && !!authClient.id;

    const styles = { menuItem : { textDecoration: 'none', fontWeight: 500, fontSize: '1.25rem' } };
    if (props.appbarLinkColor) {
        styles.menuItem.color = props.appbarLinkColor;
    }

    let logoutButton = '';
    if (clientIsAuthenticated) {
        logoutButton = <MenuItem className="mr-1">
            <Button variant="outlined" style={{ backgroundColor: APPBAR_LOGOUT_BUTTON_BG_COLOR, color: APPBAR_LOGOUT_BUTTON_COLOR }} onClick={() => dispatch(attemptClientLogout())}>
                <ExitToAppIcon className="mr-sm-2" />
                <span className="d-none d-sm-inline">
                    <Translate value="common:logout" />
                </span>
            </Button>
        </MenuItem>
    }

    // TODO: translate <Link>
    // TODO: <Translate name="common:logout">
    // TODO: Logo
    // TODO: dynamic badge content from store, show if greater than 0
    // TODO: logout button
    return (
        <BackToTop appbarBackgroundColor={props.appbarBackgroundColor}>
            <MenuItem className="mx-1">
                <Link to="/" style={styles.menuItem}>
                    <img width="50px" height="50px" src="/img/ghost1.svg" />
                    <img width="50px" height="50px" src="/img/ghost2.svg" />
                </Link>
            </MenuItem>

            <MenuItem className="ml-auto">
                <Link to={clientIsAuthenticated ? '/profile' : '/login'} style={styles.menuItem}>
                    <Button variant="outlined" style={{ backgroundColor: APPBAR_LOGIN_BUTTON_BG_COLOR, color: APPBAR_LOGIN_BUTTON_COLOR }}>
                        <PersonIcon className="mr-sm-2" />
                        <span className="d-none d-sm-inline">
                            <Translate value={clientIsAuthenticated ? 'common:profile' : 'common:login'} />
                        </span>
                    </Button>
                </Link>
            </MenuItem>

            <MenuItem className="mx-2">
                <I18nSelect />
            </MenuItem>

            {logoutButton}

            <MenuItem className="mr-1" style={{ borderRadius: '50%' }}>
                <Link to="/cart">
                    <IconButton aria-label="cart">
                        <ShoppingCartOutlinedIcon style={{ color: 'white' }} />
                        {!props.cartCount ? '' : <Badge badgeContent={props.cartCount} color="secondary" style={{ left: '3px' }} />}
                    </IconButton>
                </Link>

            </MenuItem>
        </BackToTop>
    );
}

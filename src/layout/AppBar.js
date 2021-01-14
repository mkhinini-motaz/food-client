import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux'
import { Badge, Button, IconButton, MenuItem } from '@material-ui/core';
import PersonIcon from '@material-ui/icons/Person';
import ExitToAppIcon from '@material-ui/icons/ExitToApp';
import ShoppingCartOutlinedIcon from '@material-ui/icons/ShoppingCartOutlined';

import { APPBAR_LOGIN_BUTTON_BG_COLOR, APPBAR_LOGIN_BUTTON_COLOR } from '../constants';
import { attemptClientLogout } from '../store/actions'
import BackToTop from '../components/common/BackToTop'
import I18nSelect from '../components/common/I18nSelect'
import { translate } from '../i18n';

export default function AppBar(props) {
    const selectedLang = useSelector(state => state.I18nReducer.selectedLang);
    const authClient = useSelector(state => state.AuthReducer.authClient);
    const clientIsAuthenticated = !!authClient.id;

    const styles = { menuItem : { textDecoration: 'none', fontWeight: 500, fontSize: '1.25rem' } };
    if (props.appbarLinkColor) {
        styles.menuItem.color = props.appbarLinkColor;
    }

    let logoutButton = '';
    if (clientIsAuthenticated) {
        logoutButton = <MenuItem className="mr-1">
            <Button variant="outlined" style={{ backgroundColor: APPBAR_LOGOUT_BUTTON_BG_COLOR, color: APPBAR_LOGOUT_BUTTON_COLOR }} onClick={() => dispatch(attemptClientLogout())}>
                <ExitToAppIcon className="mr-2" />
                <Translate value="common:logout" />
            </Button>
        </MenuItem>
    }
    // TODO: translate <Link>
    // TODO: Logo
    // TODO: dynamic badge content from store, show if greater than 0
    return (
        <BackToTop appbarBackgroundColor={props.appbarBackgroundColor}>
            <MenuItem className="mx-1">
                <Link to="/" style={styles.menuItem}>Logo</Link>
            </MenuItem>
            <MenuItem className="ml-auto mr-1">
                <Link to={clientIsAuthenticated ? '/profile' : '/login'} style={styles.menuItem}>
                <Button variant="outlined" style={{ backgroundColor: APPBAR_LOGIN_BUTTON_BG_COLOR, color: APPBAR_LOGIN_BUTTON_COLOR }}>
                    <PersonIcon className="mr-2" />
                    {clientIsAuthenticated ?
                        translate('common:profile', selectedLang) :
                        translate('common:login', selectedLang)
                    }
                </Button>
                </Link>
            </MenuItem>
            <MenuItem>
                <I18nSelect />
            </MenuItem>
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

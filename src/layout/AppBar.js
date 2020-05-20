import React from 'react';
import { Link } from 'react-router-dom';
import { Badge, IconButton, MenuItem } from '@material-ui/core';
import ShoppingCartOutlinedIcon from '@material-ui/icons/ShoppingCartOutlined';

import BackToTop from '../components/common/BackToTop'

export default function AppBar(props) {
    const styles = { menuItem : { textDecoration: 'none', fontWeight: 500, fontSize: '1.25rem' } };
    if (props.appbarLinkColor) {
        styles.menuItem.color = props.appbarLinkColor;
    }

    // TODO: dynamic badge content from store, show if greater than 0
    return (
        <BackToTop appbarBackgroundColor={props.appbarBackgroundColor}>
            <MenuItem className="mx-1">
                <Link to="/" style={styles.menuItem}>Home</Link>
            </MenuItem>
            <MenuItem className="ml-auto mr-1" style={{ borderRadius: '50%' }}>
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

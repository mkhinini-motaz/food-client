import React from 'react';
import { Link } from 'react-router-dom';
import { MenuItem } from '@material-ui/core';
import ShoppingCartOutlinedIcon from '@material-ui/icons/ShoppingCartOutlined';

import BackToTop from '../components/common/BackToTop'

class AppBar extends React.Component {
    styles() {
        const styles = { menuItem : { textDecoration: 'none', fontWeight: 500, fontSize: '1.25rem' } };
        if (this.props.appbarLinkColor) {
            styles.menuItem.color = this.props.appbarLinkColor;
        }
        return styles;
    }

    render() {
        const styles = this.styles();
        return (
            <BackToTop appbarBackgroundColor={this.props.appbarBackgroundColor}>
                <MenuItem className="mx-1">
                    <Link to="/" style={styles.menuItem}>Home</Link>
                </MenuItem>
                <MenuItem className="ml-auto mr-1" style={{ borderRadius: '50%' }}>
                    <Link to="/cart">
                        <ShoppingCartOutlinedIcon style={{ color: 'white' }} />
                    </Link>
                </MenuItem>
            </BackToTop>
        );
    }
}

export default AppBar

import React from 'react';

import { MENU_COLOR } from '../constants';
import AppBar from './AppBar'
import Footer from './Footer'

class Layout extends React.Component {
    styles = {
        mainDiv: {
            paddingTop: '3vh'
        }
    }

    render () {
        return (
            <div>
                <AppBar appbarBackgroundColor={MENU_COLOR} appbarLinkColor="#ffffff" />
                <div style={this.styles.mainDiv}>
                    <div className="container-fluid">
                        { this.props.children }
                    </div>
                </div>
                <Footer />
            </div>
        );
    }
}

export default Layout
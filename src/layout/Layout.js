import React from 'react';

import { COLOR_MAIN } from '../constants';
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
                <AppBar appbarBackgroundColor={COLOR_MAIN} appbarLinkColor="#ffffff" />
                <div className="w-100 w-sm-75 w-md-50" style={this.styles.mainDiv}>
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
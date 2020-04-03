import React from 'react';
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
                <AppBar appbarBackgroundColor="#25b9e6" appbarLinkColor="#ffffff" />
                <div style={this.styles.mainDiv}>
                    <p>This is the layout</p>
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
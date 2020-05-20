import React from 'react';
import { connect } from  'react-redux'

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
        const { cartProps } = this.props;

        return (
            <div>
                <AppBar appbarBackgroundColor={COLOR_MAIN} appbarLinkColor="#ffffff" cartCount={cartProps.cartCount} />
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

export default Layoutexport default connect(mapStateToProps)(Layout);const mapStateToProps = state => {    let cartCount = state.CartReducer.products

    if (cartCount.length > 0) {
        cartCount = cartCount.map(productInfo => productInfo.count)
            .reduce((value1, value2) => value1 + value2, 0);
    } else {
        cartCount = 0;
    }

    return {
        cartProps: { cartCount },
    };
};
export default connect(mapStateToProps)(Layout);
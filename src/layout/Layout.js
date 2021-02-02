import React from 'react';
import { connect } from  'react-redux'

import { COLOR_MAIN } from '../constants';
import AppBar from './AppBar'
import Footer from './Footer'
import ConfirmDialog from '../components/common/ConfirmDialog'

class Layout extends React.Component {
    styles = {
        mainDiv: {
            paddingTop: '3vh'
        }
    }

    render () {
        const { confirmDialogProps, cartProps } = this.props;

        return (
            <div className={'main_layout_container main_layout_container_' + this.props.selectedLang} >
                <AppBar appbarBackgroundColor={COLOR_MAIN} appbarLinkColor="#ffffff" cartCount={cartProps.cartCount} />
                <div className="mx-auto w-md-75 w-sm-100" style={this.styles.mainDiv}>
                    <div className="container-fluid">
                        { this.props.children }
                    </div>
                </div>
                <Footer />

                <ConfirmDialog
                    isVisible={confirmDialogProps.isVisible}
                    title={confirmDialogProps.title}
                    content={confirmDialogProps.content}
                    onConfirm={confirmDialogProps.onConfirm}
                    onCancel={confirmDialogProps.onCancel}
                />
            </div>
        );
    }
}

const mapStateToProps = state => {
    const { isVisible, title, content, onConfirm, onCancel } = state.ConfirmDialogReducer;
    let cartCount = state.CartReducer.products;

    if (cartCount.length > 0) {
        cartCount = cartCount.map(productInfo => productInfo.product_count)
            .reduce((value1, value2) => value1 + value2, 0);
    } else {
        cartCount = 0;
    }

    return {
        confirmDialogProps: { isVisible, title, content, onConfirm, onCancel },
        cartProps: { cartCount },
        selectedLang: state.I18nReducer.selectedLang,
    };
};
export default connect(mapStateToProps)(Layout);

import React from 'react';
import { connect } from  'react-redux'
import { Button, FormControl, TextField, Typography } from '@material-ui/core';
import InputMask from 'react-input-mask'

import { fetchProducts } from '../../store/actions';
import { SHOP_ID, APPBAR_LOGIN_BUTTON_BG_COLOR, APPBAR_LOGIN_BUTTON_COLOR } from '../../constants';
import { translate } from '../../i18n';

class Login extends React.Component {
    componentDidMount() {
        this.props.fetchProducts({ shopId: SHOP_ID, productIds: this.props.productsInfo.map(productInfo => productInfo.product_id), perPage: this.props.productsInfo.length });
    }

    translate(translationKey) {
        return translate(translationKey, this.props.selectedLang);
    }

    renderContent() {
        return <div>
            <FormControl key="login-phone" error={true} className="w-100 pb-3">
                <InputMask mask="+(216) 99 999 999" maskChar=" " >
                    {() => <TextField variant="outlined" name="phone" label={this.translate('form:phone:label')} required ></TextField>}
                </InputMask>
            </FormControl>
            <FormControl key="login-password" error={true} className="w-100 pb-3">
                <TextField variant="outlined" name="password" label={this.translate('form:password:label')} type="password" required />
            </FormControl>
            <div key="login-submit-button" className="pb-3">
                <Button variant="contained" className="w-100" style={{ backgroundColor: APPBAR_LOGIN_BUTTON_BG_COLOR, color: APPBAR_LOGIN_BUTTON_COLOR }}>
                    {this.translate('common:login')}
                </Button>
            </div>
            <div key="login-forget-password" className="pt-2 pb-0">
                <Typography color="textSecondary" variant="body2" component="body2">
                    {this.translate('common:forgot-password?')}
                </Typography>
            </div>
        </div>;
    }

    render() {
        return (
            <div className={'bg-white text-center my-5 p-5 mx-auto w-md-50 w-sm-100'}>
                {this.renderContent()}
            </div>
        );
    }
}

const mapStateToProps = state => {
    return {
        productsInfo: state.CartReducer.products,
        products: state.ProductReducer.products.data,
        currentPage: state.ProductReducer.products.current_page,
        lastPage: state.ProductReducer.products.last_page,
        productsAreLoading: state.ProductReducer.productsAreLoading,
        selectedLang: state.I18nReducer.selectedLang,
    };
};
const mapDispatchToProps = (dispatch, ownProps) => {
    return {
        fetchProducts: (payload) => dispatch(fetchProducts(payload))
    };
};

export default connect(mapStateToProps, mapDispatchToProps)(Login);

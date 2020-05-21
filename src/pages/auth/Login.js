import React from 'react';
import { connect } from  'react-redux'
import { Button, FormControl, TextField, Typography } from '@material-ui/core';
import InputMask from 'react-input-mask'

import { fetchProducts } from '../../store/actions';
import { SHOP_ID } from '../../constants';

class Login extends React.Component {
    componentDidMount() {
        this.props.fetchProducts({ shopId: SHOP_ID, productIds: this.props.productsInfo.map(productInfo => productInfo.product_id), perPage: this.props.productsInfo.length });
    }

    renderContent() {


            // TODO: translate
        return <div>
            <FormControl key="login-phone" error={true} className="w-100 pb-3">
                <InputMask mask="+(216) 99 999 999" maskChar=" " >
                    {() => <TextField variant="outlined" name="phone" label="Numéro de téléphone" required ></TextField>}
                </InputMask>
            </FormControl>
            <FormControl key="login-password" error={true} className="w-100 pb-3">
                <TextField variant="outlined" name="password" label="Mot de passe" type="password" required />
            </FormControl>
            <div key="login-submit-button" className="pb-3">
                <Button variant="contained" className="w-100" style={{ backgroundColor: '#4caf50', color: 'white' }}>
                    Login
                </Button>
            </div>
            <div key="login-forget-password" className="pt-2 pb-0">
                <Typography color="textSecondary" variant="body2" component="body2">
                    Mot de passe oublié ?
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
    };
};
const mapDispatchToProps = (dispatch, ownProps) => {
    return {
        fetchProducts: (payload) => dispatch(fetchProducts(payload))
    };
};

export default connect(mapStateToProps, mapDispatchToProps)(Login);

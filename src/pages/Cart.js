import React from 'react';
import { connect } from  'react-redux'
import { List } from '@material-ui/core';

import { fetchProducts } from '../store/actions';
import { SHOP_ID, BASE_BACKEND_URL } from '../constants';
import { formatMoneyDisplay } from '../utils'; // TODO: get shop_id from elsewhere
import Loader from '../components/common/Loader';
import ProductCartItem from '../components/product/ProductCartItem'

class Cart extends React.Component {
    componentDidMount() {
        this.props.fetchProducts({ shopId: SHOP_ID, productIds: this.props.productsInfo.map(productInfo => productInfo.product_id), perPage: this.props.productsInfo.length });
    }

    renderContent() {
        if (this.props.productsAreLoading) {
            return <Loader />;
        }
        if (!this.props.productsAreLoading && this.props.products.length === 0) {
return 'no data'; // TODO: implement
        }

        let elements = [];
        let totalPrice = 0;
        let product;
        for (let productInfo of this.props.productsInfo) {
            product = this.props.products.filter(product => product.id === productInfo.product_id).shift();

            if (!product) {
                continue;
            }

            elements.push(<ProductCartItem
                key={'cart-product-cart-item-' + product.id}
                product={{
                    id: product.id,
                    name: product.name + ' ' + product.brand,
                    count: productInfo.count,
                    photo: BASE_BACKEND_URL + product.photo,
                    price: formatMoneyDisplay(product.price),
                    total: formatMoneyDisplay(product.price * productInfo.count),
                }}
            />);

            totalPrice += product.price * productInfo.count
        }

        elements.push(<ProductCartItem
            key={'cart-product-cart-item-total'}
            hideDivider
            product={{
                name: 'Total', // TODO: translate
                total: formatMoneyDisplay(totalPrice),
            }}
        />);

        return (
            <List className="bg-white">
                {elements}
            </List>
        );
    }

    render() {
        return (
            <div className={'text-center my-5 mx-auto w-100 w-md-75'}>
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

export default connect(mapStateToProps, mapDispatchToProps)(Cart);

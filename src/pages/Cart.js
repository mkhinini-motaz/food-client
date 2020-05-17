import React from 'react';
import { connect } from  'react-redux'

import { fetchProducts } from '../store/actions';
import { SHOP_ID, COLOR_MAIN } from '../constants';
import { formatMoneyDisplay } from '../utils'; // TODO: get shop_id from elsewhere
import Loader from '../components/common/Loader';
import DataTable from '../components/common/DataTable';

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

        let headers = [ 'name', 'count', 'price', 'total', 'actions' ];
        let elements = [];
        let totalPrice = 0;
        let product;
        for (let productInfo of this.props.productsInfo) {
            product = this.props.products.filter(product => product.id === productInfo.product_id).shift();

            if (!product) {
                continue;
            }

            totalPrice += product.price * productInfo.count
            elements.push({
                id: product.id,
                name: product.name,
                count: productInfo.count,
                price: formatMoneyDisplay(product.price),
                total: formatMoneyDisplay(product.price * productInfo.count),
            });
        }

        elements.push({
            id: 'no-id',
            name: 'Total', // TODO: translate
            total: formatMoneyDisplay(totalPrice),
        });

        return <DataTable headers={headers} items={elements} headersColor={COLOR_MAIN} />;
    }

    render() {
        return (
            <div className={'text-center my-5'}>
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

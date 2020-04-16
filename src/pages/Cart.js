import React from 'react';
import { connect } from  'react-redux'

import { fetchProducts } from '../actions';
import { SHOP_ID } from '../constants'; // TODO: take shop_id from elsewhere
import ProductCardList from '../components/product/ProductCardList';
import Loader from '../components/common/Loader';
import Pagination from '../components/common/Pagination';

class Cart extends React.Component {
    componentDidMount() {
        this.props.fetchProducts({ shopId: SHOP_ID, productIds: this.props.productsInfo.map(productInfo => productInfo.product_id) });
    }

    renderContent() {
        if (this.props.productsAreLoading) {
            return <Loader />;
        }
        if (!this.props.productsAreLoading && this.props.products.length === 0) {
return 'no data'; // TODO: implement
        }
        return (
            <div>
                <ProductCardList products={this.props.products}  key={'category-show-product-card-list'} />
                <Pagination
                    currentPage={this.props.currentPage}
                    lastPage={this.props.lastPage}
                    onChange={(event, page) => this.props.fetchProducts({
                        shopId: SHOP_ID,
                        productIds: this.props.productsInfo.map(productInfo => productInfo.product_id),
                        page
                    })}
                />
            </div>
        );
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

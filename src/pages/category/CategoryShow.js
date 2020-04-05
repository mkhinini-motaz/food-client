import React from 'react';
import { connect } from 'react-redux'

import { fetchProducts } from '../../actions'
import ProductCardList from '../../components/product/ProductCardList';
import Loader from '../../components/Loader';

class CategoryShow extends React.Component {
    componentDidMount() {
        this.props.fetchproducts({ categoryId: this.props.categoryId });
    }

    nextPage() {

    }

    render() {
        let render = [];
        if (this.props.productsAreLoading) {
            render = <Loader />;
        } else if (!this.props.productsAreLoading && this.props.products.length === 0) {
render = 'no data'; // TODO: implement
        } else {
            render.push(<ProductCardList key={'category-show-product-card-list'} products={this.props.products} />);
        }
        return (
            <div className={'text-center'}>
                {render}
            </div>
        );
    }
}

const mapStateToProps = state => {
    return {
        products: state.ProductReducer.products.data,
        productsAreLoading: state.ProductReducer.productsAreLoading,
    };
};
const mapDispatchToProps = (dispatch, ownProps) => {
    return {
        fetchproducts: ({ categoryId, page, perPage, orderBy, orderDirection }) => dispatch(fetchProducts({ categoryId, page, perPage, orderBy, orderDirection }))
    }; 
};
export default connect(mapStateToProps, mapDispatchToProps)(CategoryShow);

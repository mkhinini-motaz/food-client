import React from 'react';
import { connect } from  'react-redux'

import { fetchProducts } from '../../actions'
import ProductCardList from '../../components/product/ProductCardList';

class CategoryShow extends React.Component {
    componentDidMount() {
        this.props.fetchproducts(this.props.categoryId);
    }

    render() {
        let render = [];
        if (this.props.productsAreLoading) {
render = 'loader'; // TODO: implement
        } else if (!this.props.productsAreLoading && this.props.products.length === 0) {
render = 'no data'; // TODO: implement
        } else {
            render.push(<ProductCardList key={'category-show-product-card-list'} products={this.props.products} />);
        }
        return (
            <div className={'row'}>
                <div className={'col-12'}>
                    {render}
                </div>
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
        fetchproducts: (categoryId, page, perPage, orderBy, orderDirection) => dispatch(fetchProducts(categoryId, page, perPage, orderBy, orderDirection))
    }; 
};
export default connect(mapStateToProps, mapDispatchToProps)(CategoryShow);

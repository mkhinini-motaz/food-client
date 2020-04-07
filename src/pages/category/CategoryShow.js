import React from 'react';
import { connect } from 'react-redux'
import Pagination from '../../components/Pagination';

import { FETCH_TYPE_APPEND, MENU_COLOR } from '../../constants'
import { fetchProducts } from '../../actions'
import ProductCardList from '../../components/product/ProductCardList';
import Loader from '../../components/Loader';

class CategoryShow extends React.Component {
    componentDidMount() {
        this.props.fetchProducts({ categoryId: this.props.categoryId });
    }

//    

    render() {
        let render = [];
        if (this.props.productsAreLoading) {
            render = <Loader />;
        } else if (!this.props.productsAreLoading && this.props.products.length === 0) {
render = 'no data'; // TODO: implement
        } else {
            render.push(<ProductCardList products={this.props.products}  key={'category-show-product-card-list'} />);
            render.push(<Pagination currentPage={this.props.currentPage} lastPage={this.props.lastPage} onChange={(event, page) => this.props.fetchProducts({ categoryId: this.props.categoryId, page })} />); // TODO: pagination
        }
        return (
            <div className={'text-center my-5'}>
                {render}
            </div>
        );
    }
}

const mapStateToProps = state => {
    return {
        products: state.ProductReducer.products.data,
        currentPage: state.ProductReducer.products.current_page,
        lastPage: state.ProductReducer.products.last_page,
        productsAreLoading: state.ProductReducer.productsAreLoading,
    };
};
const mapDispatchToProps = (dispatch, ownProps) => {
    return {
        fetchProducts: ({ categoryId, page, perPage, orderBy, orderDirection }) => dispatch(fetchProducts({ categoryId, page, perPage, orderBy, orderDirection }))
    }; 
};
export default connect(mapStateToProps, mapDispatchToProps)(CategoryShow);

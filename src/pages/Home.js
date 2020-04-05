import React from 'react';
import { connect } from  'react-redux'

import { fetchCategories } from '../actions'
import CategoryCardList from '../components/category/CategoryCardList';

class Home extends React.Component {
    componentDidMount() {
        console.log('home props', this.props)
        this.props.fetchCategories();
    }

    render() {
        return (
            <div className={'row'}>
                <div className={'col-12'}>
                    <CategoryCardList categories={this.props.categories} />
                </div>
            </div>
        );
    }
}

const mapStateToProps = state => {
    return {
        categories: state.CategoryReducer.categories.data
    };
};
const mapDispatchToProps = dispatch => {
    return {
        fetchCategories: () => dispatch(fetchCategories())
    }; 
};
export default connect(mapStateToProps, mapDispatchToProps)(Home);

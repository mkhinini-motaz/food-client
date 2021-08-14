import React, {useEffect} from 'react';
import { useDispatch, useSelector } from 'react-redux'

import { fetchProducts } from '../../../store/actions'
import ProductCardList from '../../../components/product/ProductCardList';
import Loader from '../../../components/common/Loader';
import Pagination from '../../../components/common/Pagination';

export default function CategoryShow(props) {
    const dispatch = useDispatch();
    const { categoryId } = props;
    useEffect(() => dispatch(fetchProducts({ categoryId, orderBy: 'order', orderDirection: 'asc' })), [dispatch]);

    const productsAreLoading = useSelector(state => state.ProductReducer.productsAreLoading);
    const productsInfo       = useSelector(state => state.ProductReducer.products);
    const currentPage        = productsInfo.current_page;
    const lastPage           = productsInfo.last_page;
    const products           = productsInfo.data;

    if (productsAreLoading) {
        return <div className={'container-fluid mt-3 text-center'}><Loader /></div>;
    }
    if (! productsAreLoading && products.length === 0) {
return 'no data'; // TODO: implement
    }

    return (
        <div className={'container-fluid mt-3 text-center'}>
            <div>
                <ProductCardList products={products}  key={'category-show-product-card-list'} />
                <Pagination currentPage={currentPage} lastPage={lastPage} onChange={(event, page) => dispatch(fetchProducts({ categoryId, page }))} />
            </div>
        </div>
    );
}

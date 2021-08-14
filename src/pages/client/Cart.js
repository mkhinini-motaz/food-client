import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux'

import '../../App.css';

import { fetchProducts } from '../../store/actions';
import { SHOP_ID } from '../../constants';
import Loader from '../../components/common/Loader';
import CartContents from '../../components/cart/CartContents'
import EmptyCart from "../../components/cart/EmptyCart";

export default function Cart(props) {
    const dispatch = useDispatch();
    const productsInfo = useSelector(state => state.CartReducer.products);
    const products = useSelector(state => state.ProductReducer.products.data);
    const productsAreLoading = useSelector(state => state.ProductReducer.productsAreLoading);

    useEffect(() => {
        dispatch(fetchProducts({
            shopId: SHOP_ID,
            productIds: productsInfo.map(productInfo => productInfo.product_id),
            perPage: productsInfo.length
        }));
    }, [dispatch]);

    if (productsAreLoading) {
        return (
        <div className="container-fluid">
            <div className={'text-center my-3 mx-auto w-md-75 w-sm-100'}>
                <Loader />
            </div>
        </div>
        );
    }

    if (! productsAreLoading && productsInfo.length === 0) {
        return (
        <div className="container-fluid">
            <div className={'text-center my-3 mx-auto w-md-75 w-sm-100'}>
                <EmptyCart />
            </div>
        </div>
        );
    }

    return (
        <div className="container-fluid">
            <div className={'text-center my-3 mx-auto w-md-75 w-sm-100'}>
                <CartContents products={products} productsInfo={productsInfo} />
            </div>
        </div>
    );
}

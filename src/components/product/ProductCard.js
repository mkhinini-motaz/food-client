import React from 'react';
import { useSelector, useDispatch } from 'react-redux'
import { Typography } from '@material-ui/core';

import { setCartProduct } from '../../store/actions'
import Card from '../common/Card';
import QuantityActionButton from '../common/QuantityActionButton';
import { BASE_BACKEND_URL } from '../../constants'
import { formatMoneyDisplay } from '../../utils';

export default function ProductCard(props) {
    const dispatch = useDispatch();
    const { product } = props;
    const productInCart = useSelector(state => {
        return state.CartReducer.products.find(productInfo => productInfo.product_id === product.id)
    }) || { count: 0 };

    const actions = [
        <QuantityActionButton
            key={'product-card-' + product.id + '-quantity-action-button'}
            count={productInCart.count}
            className="ml-auto mr-0 w-50"
            textAlign="right"
            onClick={newValue => dispatch(setCartProduct({ product_id: product.id, count: newValue }))}
        />
    ];
    return (
        <Card
            title={product.name + ' ' + product.brand}
            image={BASE_BACKEND_URL + product.photo}
            actions={actions}
            showDelay={props.showDelay}
            bottomText={formatMoneyDisplay(product.price)}
            disabled
        >
            <Typography variant="body2" color="textSecondary" component="p">
                {product.description}
            </Typography>
        </Card>
    );
}

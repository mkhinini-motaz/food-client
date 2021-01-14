import React from 'react';
import { List } from '@material-ui/core';

import { BASE_BACKEND_URL, COMPONENT_SHOW_DELAY } from '../../constants';
import ProductCartItem from './ProductCartItem';
import Translate from '../common/Translate';
import MoneyFormatter from '../common/MoneyFormatter';

function productInfoForCartItem(product, productCartInfo) {
    return {
        id: product.id,
        name: product.name + ' ' + product.brand,
        count: productCartInfo.count,
        photo: BASE_BACKEND_URL + product.photo,
        price: <MoneyFormatter value={product.price} />,
        total: <MoneyFormatter value={product.price * productCartInfo.count} />,
    };
}

export default function ProductCartItemsList(props) {
    let productCartItemComponents = [];
    let showDelay = 0;
    let totalPrice = 0;
    let product;
    for (let productCartInfo of props.productsInfo) {
        product = props.products.filter(product => product.id === productCartInfo.product_id).shift();
        if (!product) {
            continue;
        }

        productCartItemComponents.push(<ProductCartItem
            key={'product-cart-item-' + product.id}
            showDelay={showDelay}
            product={productInfoForCartItem(product, productCartInfo)}
        />);

        totalPrice += product.price * productCartInfo.count
        showDelay += COMPONENT_SHOW_DELAY;
    }

    productCartItemComponents.push(<ProductCartItem
        key={'product-cart-item-total'}
        showDelay={showDelay}
        hideDivider
        product={{
            name: <Translate value="form:total:label" />,
            total: <MoneyFormatter value={totalPrice} />,
        }}
    />);

    return (
        <List className="bg-white">
            {productCartItemComponents}
        </List>
    );
}

import React from 'react';
import { useSelector } from 'react-redux'
import { List } from '@material-ui/core';

import ProductCartItem from './ProductCartItem';
import { BASE_BACKEND_URL, COMPONENT_SHOW_DELAY } from '../../constants';
import { translate } from '../../i18n';
import { formatMoneyDisplay } from '../../utils';

function productInfoForCartItem(product, productCartInfo) {
    return {
        id: product.id,
        name: product.name + ' ' + product.brand,
        count: productCartInfo.count,
        photo: BASE_BACKEND_URL + product.photo,
        price: formatMoneyDisplay(product.price),
        total: formatMoneyDisplay(product.price * productCartInfo.count),
    };
}

export default function ProductCartItemsList(props) {
    const selectedLang = useSelector(state => state.I18nReducer.selectedLang);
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
            name: translate('form:total:label', selectedLang), // TODO: translate
            total: formatMoneyDisplay(totalPrice),
        }}
    />);

    return (
        <List className="bg-white">
            {productCartItemComponents}
        </List>
    );
}

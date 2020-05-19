import React from 'react';

import ProductCard from './ProductCard';
import { COMPONENT_SHOW_DELAY } from '../../constants';

export default function ProductCardList(props) {
    let productCards = [];
    let showDelay = 0;
    for (let product of props.products) {
        productCards.push((
            <ProductCard key={'product-card-' + product.id} product={product} showDelay={showDelay} />
        ));
        showDelay += COMPONENT_SHOW_DELAY;
    }

    return (
        <div>
            {productCards}
        </div>
    );
}

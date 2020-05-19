import React from 'react';

import ProductCard from './ProductCard';
import { CARD_SHOW_DELAY_INTERVAL } from '../../constants';

export default function ProductCardList(props) {
    let productCards = [];
    let showDelay = 0;
    for (let product of props.products) {
        productCards.push((
            <ProductCard key={'product-card-' + product.id} product={product} showDelay={showDelay} />
        ));
        showDelay += CARD_SHOW_DELAY_INTERVAL;
    }

    return (
        <div>
            {productCards}
        </div>
    );
}

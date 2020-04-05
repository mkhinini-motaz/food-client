import React from 'react';

import ProductCard from './ProductCard';

export default function ProductCardList(props) {
    let productCards = [];
    for (let product of props.products) {
        productCards.push((
            <ProductCard key={'product-card-' + product.id} product={product} />
        ));
    }

    return (
        <div>
            {productCards}
        </div>
    );
}

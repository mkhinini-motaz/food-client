import React from 'react';

import { COMPONENT_SHOW_DELAY } from '../../constants';
import PromoCode from "./PromoCode";
import Total from "./Total";
import SubmitOrder from "./SubmitOrder";
import Map from "./Map";
import AdditionalNote from "./AdditionalNote";
import ProductsList from "./ProductsList";

export default function CartContents(props) {
    let showDelay = COMPONENT_SHOW_DELAY * (props.products?.length || 1);
    let totalPrice = 0;
    let product;
    for (let [index, productCartInfo] of props.productsInfo.entries()) {
        product = props.products.filter(product => product.id === productCartInfo.product_id).shift();
        totalPrice += product.price * productCartInfo.product_count;
    }

    return (
        <div style={{ position: 'relative' }}>
            <ProductsList products={props.products} productsInfo={props.productsInfo} />
            <PromoCode showDelay={showDelay + COMPONENT_SHOW_DELAY * 2} />
            <Total value={totalPrice} showDelay={showDelay + COMPONENT_SHOW_DELAY * 3} />
            <Map showDelay={showDelay + COMPONENT_SHOW_DELAY * 4} />
            <AdditionalNote showDelay={showDelay + COMPONENT_SHOW_DELAY * 5} />
            <SubmitOrder showDelay={showDelay + COMPONENT_SHOW_DELAY * 6} />
        </div>
    );
}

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

// TODO: show how many points will be won by current order
    return (
        <div style={{ position: 'relative' }}>
            <ProductsList products={props.products} productsInfo={props.productsInfo} />
            <PromoCode showDelay={showDelay + COMPONENT_SHOW_DELAY * 2} />
            <Total products={props.products} productsInfo={props.productsInfo} showDelay={showDelay + COMPONENT_SHOW_DELAY * 3} />
            <Map showDelay={showDelay + COMPONENT_SHOW_DELAY * 4} />
            <AdditionalNote showDelay={showDelay + COMPONENT_SHOW_DELAY * 5} />
            <SubmitOrder showDelay={showDelay + COMPONENT_SHOW_DELAY * 6} />
        </div>
    );
}

import React, { useEffect } from 'react';

import { COMPONENT_SHOW_DELAY, TYPE_DELIVERY } from '../../constants';
import PromoCode from "./PromoCode";
import Total from "./Total";
import SubmitOrder from "./SubmitOrder";
import Map from "./Map";
import AdditionalNote from "./AdditionalNote";
import ProductList from "./ProductList";
import Type from "./Type";
import { useSelector } from "react-redux";

export default function CartContents(props) {
    let showDelay = COMPONENT_SHOW_DELAY * (props.products?.length || 1);
    const type = useSelector(state => state.CartReducer.type);
    const [ isShown, setIsShown ] = React.useState(false);
    let i = 1;
    useEffect(() => {
        setIsShown(true);
    }, []);

// TODO: show how many points will be won by current order
    return (
        <div style={{ position: 'relative' }}>
            <ProductList products={props.products} productsInfo={props.productsInfo} />
            <PromoCode showDelay={showDelay + COMPONENT_SHOW_DELAY * (i++)} />
            <Total products={props.products} productsInfo={props.productsInfo} showDelay={showDelay + COMPONENT_SHOW_DELAY * (i++)} />
            <Type showDelay={showDelay + COMPONENT_SHOW_DELAY * (i++)} />
            {(''+type) !== (''+TYPE_DELIVERY) ? '' :
                <Map showDelay={isShown ? -400 : showDelay + COMPONENT_SHOW_DELAY * (i++)} />
            }
            <AdditionalNote showDelay={showDelay + COMPONENT_SHOW_DELAY * (i++)} />
            <SubmitOrder showDelay={showDelay + COMPONENT_SHOW_DELAY * (i++)} />
        </div>
    );
}

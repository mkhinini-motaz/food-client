import React from 'react';
import { useSelector } from 'react-redux'

import ShopShow from './ShopShow';
import { COMPONENT_SHOW_DELAY } from '../../constants';

export default function ShopList(props) {
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    let shopCards = [];
    let showDelay = props.showDelay || 0;

    for (let shop of props.shops) {
        shopCards.push((
            <ShopShow key={'shop-card-' + shop.id} shop={shop} showDelay={showDelay} />
        ));
        showDelay += COMPONENT_SHOW_DELAY;
    }

    const flexRowClassName = 'd-flex flex-wrap justify-content-center flex-row' +
        (selectedLangWriteFrom === 'right' ? '-reverse' : '');

    return (
        <div className={flexRowClassName}>
            {shopCards}
        </div>
    );
}

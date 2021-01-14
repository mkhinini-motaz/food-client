import React from 'react';
import { useSelector, useDispatch } from 'react-redux'
import { Typography } from '@material-ui/core';

import { setCartProduct } from '../../store/actions'
import Card from '../common/Card';
import QuantityActionButton from '../common/QuantityActionButton';
import { BASE_BACKEND_URL } from '../../constants'
import { formatMoneyDisplay } from '../../utils';
import MoneyFormatter from "../common/MoneyFormatter";

export default function ProductCard(props) {
    const dispatch = useDispatch();
    const { product } = props;
    const productInCart = useSelector(state => {
        return state.CartReducer.products.find(productInfo => productInfo.product_id === product.id)
    }) || { count: 0 };

    const selectedLang = useSelector(state => state.I18nReducer.selectedLang);
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);

    const flexRowClassName = selectedLangWriteFrom === 'right' ? 'd-flex flex-row-reverse justify-content-end' : '';
    const cardActionsClassName = selectedLangWriteFrom === 'right' ? 'flex-row-reverse mr_12px' : '';

    const actions = [
        <QuantityActionButton
            key={'product-card-' + product.id + '-quantity-action-button'}
            count={productInCart.count}
            classes={{ root: flexRowClassName }}
            textAlign={selectedLangWriteFrom === 'right' ? 'left' : 'right' }
            onClick={newValue => dispatch(setCartProduct({ product_id: product.id, count: newValue }))}
        />
    ];
    return (
        <Card
            title={product.name + ' ' + product.brand}
            image={BASE_BACKEND_URL + product.photo}
            actions={actions}
            showDelay={props.showDelay}
            bottomText={<MoneyFormatter value={product.price} />}
            classes={{ cardActions : cardActionsClassName }}
            disabled
        >
            <Typography variant="body1" color="textSecondary" component="p">
                {product.description}
            </Typography>
        </Card>
    );
}

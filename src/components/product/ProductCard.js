import React from 'react';
import { useSelector, useDispatch } from 'react-redux'
import { Typography } from '@material-ui/core';

import Card from '../common/Card';
import QuantityActionButton from '../common/QuantityActionButton';
import MoneyFormatter from "../common/MoneyFormatter";
import ProductCreateDialog from './ProductCreateDialog';
import ProductDeleteDialog from './ProductDeleteDialog';
import { setCartProductTypeFixed } from '../../store/actions'
import { BASE_BACKEND_URL, PRODUCT } from '../../constants'

export default function ProductCard(props) {
    const dispatch = useDispatch();
    const { product } = props;
    const productInCart = useSelector(state => {
        return state.CartReducer.products.find(productInfo => productInfo.product_id === product.id)
    }) || { count: 0 };
    const [ productCreateModalIsVisible, setProductCreateModalIsVisible ] = React.useState(false);
    const [ productDeleteModalIsVisible, setProductDeleteModalIsVisible ] = React.useState(false);

    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const flexRowClassName = selectedLangWriteFrom === 'right' ? 'd-flex flex-row-reverse justify-content-end' : '';
    const cardActionsClassName = selectedLangWriteFrom === 'right' ? 'flex-row-reverse mr_12px' : '';

    const quantityButtonOnClick = (newValue, addedValue) => {
        if (product.type === PRODUCT.TYPE_FIXED) {
            return dispatch(setCartProductTypeFixed({ product_id: product.id, product_count: newValue }));
        }

        if (product.type === PRODUCT.TYPE_WITH_OPTIONS) {
            if (addedValue > 0) {
                return setProductCreateModalIsVisible(true);
            }
            return setProductDeleteModalIsVisible(true);
        }
    };

    const actions = [
        <QuantityActionButton
            key={'product-card-' + product.id + '-quantity-action-button'}
            count={productInCart.product_count}
            classes={{ root: flexRowClassName }}
            textAlign={selectedLangWriteFrom === 'right' ? 'left' : 'right' }
            onClick={quantityButtonOnClick}
        />
    ];
    return (
        <Card
            title={product.name}
            image={BASE_BACKEND_URL + product.photo}
            actions={actions}
            showDelay={props.showDelay}
            bottomText={<MoneyFormatter value={product.price} />}
            classes={{ cardActions : cardActionsClassName }}
            disabled
            style={{backgroundColor: "#f5952f"}}
        >
            <Typography variant="body1" color="textSecondary" component="p">
                {product.description}
            </Typography>
            {/* TODO: move to Layout */}
            <ProductCreateDialog
                product={product}
                productInCart={productInCart}
                isVisible={productCreateModalIsVisible}
                onConfirm={() => setProductCreateModalIsVisible(false)}
                onCancel={() => setProductCreateModalIsVisible(false)}
            />
            {/* TODO: move to Layout */}
            <ProductDeleteDialog
                product={product}
                productInCart={productInCart}
                isVisible={productDeleteModalIsVisible}
                onConfirm={() => setProductDeleteModalIsVisible(false)}
                onCancel={() => setProductDeleteModalIsVisible(false)}
            />
        </Card>
    );
}

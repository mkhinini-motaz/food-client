import React from 'react';
import { useSelector, useDispatch } from 'react-redux'
import { Typography, makeStyles } from '@material-ui/core';

import CardWithImage from '../common/CardWithImage';
import QuantityActionButton from '../common/QuantityActionButton';
import MoneyFormatter from "../common/MoneyFormatter";
import { BASE_BACKEND_URL, PRODUCT, COLOR_PRIMARY } from '../../constants'
import { setCartProductTypeFixed, showSnackbar } from '../../store/actions'
import { showProductCreateDialog, showProductDeleteDialog } from "../../store/actions/productDialog";
import TranslateField from "../common/TranslateField";

export default function ProductCard(props) {
    const { selectedLang, selectedLangWriteFrom } = useSelector(state => state.I18nReducer);
    const classes = makeStyles({
        loyaltyPoints: {
            backgroundColor: COLOR_PRIMARY,
            position: "absolute",
            color: 'white',
            zIndex: 3,
            textAlign: 'center',
            textTransform: 'uppercase',
            padding: 5,
            top: 0,
            [selectedLangWriteFrom === 'left' ? 'right' : 'left']: 0,
            minWidth: '35px',
            fontSize: '17px',
            fontWeight: '500',
            borderRadius: selectedLangWriteFrom === 'left' ? '0 15px 0 15px' : '15px 0 15px 0',
        },
    })();

    const dispatch = useDispatch();
    const { product } = props;
    const { productCount, hasDifferentOptions = false } = useSelector(state => {
        if (product.type === PRODUCT.TYPE_FIXED || product.type === PRODUCT.TYPE_WEIGHTABLE) {
            const fixedProduct = state.CartReducer.products
                .find(productInfo => productInfo.product_id === product.id) ||
                { product_count: 0 };
            return { productCount: fixedProduct.product_count };
        }

        if (product.type === PRODUCT.TYPE_WITH_OPTIONS) {
            const products = state.CartReducer.products.filter(element => element.product_id === product.id);
            if (0 === products.length) {
                return { productCount: 0 };
            }

            let productCount = 0;
            let hasDifferentOptions = false;
            let productIdInCart;
            for (let cartProduct of products) {
                productCount += cartProduct.product_count;
                if (productIdInCart && productIdInCart !== cartProduct.id_in_cart) {
                    hasDifferentOptions = true;
                }
                productIdInCart = cartProduct.id_in_cart;
            }
            return { productCount, hasDifferentOptions };
        }
    });

    const flexRowClassName      = selectedLangWriteFrom === 'right' ? 'd-flex flex-row-reverse justify-content-end' : '';
    const cardActionsClassName  = selectedLangWriteFrom === 'right' ? 'flex-row-reverse mr_12px' : '';

    const quantityButtonOnClick = (newValue, addedValue) => {
        if (product.type === PRODUCT.TYPE_FIXED || product.type === PRODUCT.TYPE_WEIGHTABLE) {
            return dispatch(setCartProductTypeFixed({ product_id: product.id, product_count: newValue }));
        }

        if (product.type === PRODUCT.TYPE_WITH_OPTIONS) {
            if (addedValue > 0) {
                return dispatch(showProductCreateDialog(product));
            }

            if (addedValue < 0 && ! hasDifferentOptions) {
                return dispatch(setCartProductTypeFixed({ product_id: product.id, product_count: newValue }));
            }
            return dispatch(showProductDeleteDialog(product));
        }
    };

    const actions = [
        <QuantityActionButton
            key={'product-card-' + product.id + '-quantity-action-button'}
            count={productCount}
            classes={{ root: flexRowClassName }}
            textAlign={selectedLangWriteFrom === 'right' ? 'left' : 'right' }
            onClick={quantityButtonOnClick}
            lang={selectedLang}
            forWeight={product.type === PRODUCT.TYPE_WEIGHTABLE}
        />
    ];
    return (
        <CardWithImage
            title={<TranslateField value={product.name} />}
            image={BASE_BACKEND_URL + product.photo}
            actions={actions}
            showDelay={props.showDelay}
            bottomText={<MoneyFormatter value={product.price} />}
            classes={{ cardActions : cardActionsClassName }}
            disabled
            style={{backgroundColor: "#f5952f"}}
        >
            {! product.added_loyalty_points ? '' :
                <div className={classes.loyaltyPoints}><span>+ {product.added_loyalty_points}</span></div>
            }
        </CardWithImage>
    );
}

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
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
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
    const productCountInCart = useSelector(state => {
        if (product.type === PRODUCT.TYPE_FIXED) {
            const fixedProduct = state.CartReducer.products
                .find(productInfo => productInfo.product_id === product.id) ||
                { product_count: 0 };
            return fixedProduct.product_count;
        }

        if (product.type === PRODUCT.TYPE_WITH_OPTIONS) {
            const products = state.CartReducer.products.filter(element => element.product_id === product.id);
            if (0 === products.length) {
                return 0;
            }

            let productCount = 0;
            for (let cartProduct of products) {
                productCount += cartProduct.product_count;
            }
            return productCount;
        }
    });

    const orderInProgress       = useSelector(state => state.CartReducer.orderInProgress);
    const flexRowClassName      = selectedLangWriteFrom === 'right' ? 'd-flex flex-row-reverse justify-content-end' : '';
    const cardActionsClassName  = selectedLangWriteFrom === 'right' ? 'flex-row-reverse mr_12px' : '';

    const quantityButtonOnClick = (newValue, addedValue) => {
        if (orderInProgress) {
            dispatch(showSnackbar({ message: 'cart:order:in_progress', severity: 'error' }));
            return;
        }
        if (product.type === PRODUCT.TYPE_FIXED) {
            return dispatch(setCartProductTypeFixed({ product_id: product.id, product_count: newValue }));
        }

        if (product.type === PRODUCT.TYPE_WITH_OPTIONS) {
            if (addedValue > 0) {
                return dispatch(showProductCreateDialog(product));
            }
            return dispatch(showProductDeleteDialog(product));
        }
    };

    const actions = [
        <QuantityActionButton
            key={'product-card-' + product.id + '-quantity-action-button'}
            count={productCountInCart}
            classes={{ root: flexRowClassName }}
            textAlign={selectedLangWriteFrom === 'right' ? 'left' : 'right' }
            onClick={quantityButtonOnClick}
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
            <Typography variant="body1" color="textSecondary" component="p">
                <TranslateField value={product.description} />
            </Typography>
        </CardWithImage>
    );
}

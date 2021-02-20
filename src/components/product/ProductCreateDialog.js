import React from 'react';
import { useSelector, useDispatch } from 'react-redux'
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography } from '@material-ui/core';

import Translate from '../common/Translate';
import ProductItemCategories from "../cart/ProductItemCategories";
import { setCartProductTypeWithOptions, hideProductCreateDialog } from "../../store/actions";
import TranslateField from "../common/TranslateField";

export default function ProductCreateDialog(props) {
    const dispatch = useDispatch();
    const { product, isVisible } = props;
    const [ productItemChoices, setProductItemChoices ] = React.useState([]);
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);

    const flexRowClassName = selectedLangWriteFrom === 'right' ? 'flex-row-reverse' : '';
    const textAlign = selectedLangWriteFrom === 'right' ? 'text-right' : '';

    return (
        <Dialog
            fullWidth
            open={isVisible}
            onClose={() => dispatch(hideProductCreateDialog())}
        >
            <DialogTitle className={textAlign}>
                <Typography variant="h4" component="span" color="primary">
                    <TranslateField value={product} field="name" />
                </Typography>
            </DialogTitle>

            <DialogContent className={textAlign + ' word_break_break_word'}>
                <ProductItemCategories
                    productItemCategories={product.product_item_categories}
                    defaultChoices={productItemChoices}
                    onChange={(productItemChoicesNewValue) => {
                        setProductItemChoices([ ...productItemChoicesNewValue ]);
                    }}
                />
            </DialogContent>

            <DialogActions className={flexRowClassName}>
                <Button onClick={() => dispatch(hideProductCreateDialog())} color="primary">
                    <Translate value="common:cancel" />
                </Button>
                <Button variant="contained" onClick={() => {
                    dispatch(setCartProductTypeWithOptions({ product_id: product.id, product_count: 1, productItems: productItemChoices }));
                    dispatch(hideProductCreateDialog());
                }} color="primary">
                    <Translate value="common:confirm" />
                </Button>
            </DialogActions>
        </Dialog>
    );
}

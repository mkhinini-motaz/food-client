import React, {useEffect} from 'react';
import { useSelector, useDispatch } from 'react-redux'
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography } from '@material-ui/core';

import Translate from '../common/Translate';
import IngredientCategories from "../cart/IngredientCategories";
import {setCartProductTypeWithOptions, hideProductCreateDialog, showSnackbar} from "../../store/actions";
import TranslateField from "../common/TranslateField";
import QuantityActionButton from "../common/QuantityActionButton";

export default function ProductCreateDialog(props) {
    const dispatch = useDispatch();
    const { product, isVisible } = props;
    const [ ingredientChoices, setIngredientChoices ] = React.useState([]);
    const [ productCount, setProductCount ] = React.useState(1);
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);

    const flexRowClassName = selectedLangWriteFrom === 'right' ? 'flex-row-reverse' : '';
    const textAlign = selectedLangWriteFrom === 'right' ? 'text-right' : '';

    const productCountOnChange = newCount => { setProductCount(newCount > 0 ? newCount : 1); };

    useEffect(() => {
        setProductCount(1);
        setIngredientChoices([]);
    }, [ isVisible ]);

    return (
        <Dialog fullWidth
                open={isVisible}
                onClose={() => dispatch(hideProductCreateDialog())}
        >
            <DialogTitle className={textAlign + " " + flexRowClassName + " d-flex"}>
                <Typography variant="h4" component="span" color="primary" classes={{ h2: 'd-flex' }} style={{ flexGrow: 3 }}>
                    <TranslateField value={product} field="name" />
                </Typography>
                {/* TODO: display price */}
                <QuantityActionButton classes={{ root: "d-inline" }}
                                      count={productCount} minimumCount={1}
                                      onClick={productCountOnChange}
                                      style={{ flexGrow: 1 }}
                />
            </DialogTitle>

            <DialogContent className={textAlign + ' word_break_break_word'}>
                <IngredientCategories
                    ingredientCategories={product.ingredient_categories}
                    defaultChoices={ingredientChoices}
                    onChange={(ingredientChoicesNewValue) => {
                        setIngredientChoices([ ...ingredientChoicesNewValue ]);
                    }}
                />
            </DialogContent>

            <DialogActions className={flexRowClassName}>
                <Button onClick={() => dispatch(hideProductCreateDialog())} color="primary">
                    <Translate value="common:cancel" />
                </Button>
                <Button variant="contained" onClick={() => {
                    dispatch(setCartProductTypeWithOptions({ product_id: product.id, product_count: productCount, ingredients: ingredientChoices }));
                    dispatch(hideProductCreateDialog());
                }} color="primary">
                    <Translate value="common:confirm" />
                </Button>
            </DialogActions>
        </Dialog>
    );
}

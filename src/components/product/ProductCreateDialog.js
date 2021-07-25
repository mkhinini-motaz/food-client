import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux'
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography } from '@material-ui/core';

import Translate from '../common/Translate';
import IngredientCategories from "./IngredientCategories";
import TranslateField from "../common/TranslateField";
import QuantityActionButton from "../common/QuantityActionButton";
import MoneyFormatter from "../common/MoneyFormatter";
import {setCartProductTypeWithOptions, hideProductCreateDialog, showSnackbar} from "../../store/actions";
import {indexIngredientsByCategory, productPrice} from "../../utils";
import { COLOR_PRIMARY } from "../../constants";

export default function ProductCreateDialog(props) {
    const dispatch = useDispatch();
    const { product, isVisible } = props;

    const [ productCount, setProductCount ]           = React.useState(1);
    const [ ingredientChoices, setIngredientChoices ] = React.useState([]);

    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const productChoicesPrice   = productPrice(
        product,
        { ingredients: ingredientChoices, product_count: productCount }
    );

    const textAlign         = selectedLangWriteFrom === 'right' ? ' text-right ' : '';
    const flexRowClassName  = selectedLangWriteFrom === 'right' ? ' flex-row-reverse ' : '';
    const textAlignReversed = selectedLangWriteFrom === 'left' ? ' text-right ' : '';

    const productCountOnChange = newCount => { setProductCount(newCount > 0 ? newCount : 1); };
    const onConfirm = () => {
        const indexedIngredients = indexIngredientsByCategory(ingredientChoices);
        let ingredientsForCategory;

        for (let ingredientCategory of product.ingredient_categories) {
            ingredientsForCategory = indexedIngredients[ingredientCategory.id] || [];
            if (ingredientsForCategory.length < ingredientCategory.min_ingredients) {
                dispatch(showSnackbar({
                    message: 'ingredient:min:count',
                    messageParams: {
                        ingredientCount: ingredientCategory.min_ingredients,
                        ingredientCategoryName: ingredientCategory.name,
                    },
                    severity: 'error'
                }));
                return;
            }

            if (ingredientsForCategory.length > ingredientCategory.max_ingredients) {
                dispatch(showSnackbar({
                    message: 'ingredient:max:count',
                    messageParams: {
                        ingredientCount: ingredientCategory.max_ingredients,
                        ingredientCategoryName: ingredientCategory.name,
                    },
                    severity: 'error'
                }));
                return;
            }
        }

            dispatch(setCartProductTypeWithOptions({ product_id: product.id, product_count: productCount, ingredients: ingredientChoices }));
        dispatch(hideProductCreateDialog());
    };

    useEffect(() => {
        setProductCount(1);
        setIngredientChoices([]);
    }, [ isVisible ]);

    return (
        <Dialog fullWidth
                open={isVisible}
                onClose={() => dispatch(hideProductCreateDialog())}
        >
            <DialogTitle>
                <div className={textAlign + flexRowClassName + " d-flex align-items-center justify-content-between"}>
                    <Typography className={flexRowClassName + " d-flex align-items-center"} variant="h4" component="span" color="primary" >
                        <TranslateField value={product.name} />
                    </Typography>
                    <span className="pt-1 px-2 color_white" style={{ backgroundColor: COLOR_PRIMARY, borderRadius: 50, }} >
                        <MoneyFormatter value={productChoicesPrice}/>
                    </span>
                </div>
                <div className={textAlignReversed}>
                    <QuantityActionButton classes={{ root: "d-inline" }}
                                          count={productCount}
                                          minimumCount={1}
                                          onClick={productCountOnChange}
                                          style={{ flexGrow: 1 }}
                    />
                </div>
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
                <Button variant="contained" onClick={onConfirm} color="primary" className="color_white">
                    <Translate value="common:confirm" />
                </Button>
            </DialogActions>
        </Dialog>
    );
}

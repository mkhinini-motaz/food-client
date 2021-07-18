import React, { useState } from 'react';
import { useDispatch } from "react-redux";

import IngredientCategory from './IngredientCategory';
import { COMPONENT_SHOW_DELAY, INGREDIENT } from "../../constants";
import {showSnackbar} from "../../store/actions";

export default function IngredientCategories(props) {
    const dispatch = useDispatch();
    const [ ingredients, setIngredients ] = useState([]);
    const ingredientsComponents = [];
    let showDelay = 0;

    const onQuantityChange = (ingredient, quantity) => {
        let newIngredients = ingredients;
        newIngredients.forEach(element => {
            if (element.id === ingredient.id) {
                element.quantity = quantity;
            }
        });
        setIngredients(newIngredients);
    };

    const createOnChangeHandler = ingredientCategory => (ingredient, isSelected) => {
        if (! isSelected) {
            const newIngredients = ingredients.filter(element => element.id !== ingredient.id);
            setIngredients(newIngredients);
            props.onChange(newIngredients);
            return;
        }

        const existingIngredientsForCategory = ingredients.filter(element => element.ingredient_category_id === ingredient.ingredient_category_id);
        let newIngredients = ingredients;
//                if (ingredientCategory.max_ingredients) { // TODO: uncomment after updating db
console.log(existingIngredientsForCategory, ingredients, ' ||||| ', existingIngredientsForCategory.length, ' >= ', ingredientCategory.pivot.max_ingredients, ' = ', existingIngredientsForCategory.length >= ingredientCategory.pivot.max_ingredients)
        if (existingIngredientsForCategory.length >= ingredientCategory.pivot.max_ingredients) {
            dispatch(showSnackbar({ message: 'ingredient:max:count', severity: 'error' })); // TODO: translations with placeholders
            return;
        }

//                if (ingredientCategory.ingredients_are_quantifiable) { // TODO: uncomment after updating db
        if (ingredientCategory.pivot.ingredients_are_quantifiable) {
            ingredient.quantity = INGREDIENT.DEFAULT_QUANTITY;
        }
// TODO: sort ingredients by ingredientCategory order
        newIngredients.push(ingredient);
        setIngredients(newIngredients);
        props.onChange(newIngredients);
    };

    for (let ingredientCategory of props.ingredientCategories || []) {
        ingredientsComponents.push(<IngredientCategory
            ingredientCategory={ingredientCategory}
            showDelay={showDelay}
            onQuantityChange={onQuantityChange}
            onChange={createOnChangeHandler(ingredientCategory)}
            defaultChoices={props.defaultChoices}
            key={'ingredient_category_' + ingredientCategory.id}
        />);
        showDelay += COMPONENT_SHOW_DELAY;
    }

    return <div>
        {ingredientsComponents}
    </div>
}

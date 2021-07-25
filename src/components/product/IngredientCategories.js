import React, { useState } from 'react';
import { useDispatch } from "react-redux";

import IngredientCategory from './IngredientCategory';
import { COMPONENT_SHOW_DELAY, INGREDIENT } from "../../constants";
import { showSnackbar } from "../../store/actions";
import { SnackBarErrorMaxIngredients } from "../../utils";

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
        if (existingIngredientsForCategory.length >= ingredientCategory.max_ingredients) {
            dispatch(showSnackbar(SnackBarErrorMaxIngredients(ingredientCategory)));
            return;
        }

        if (ingredientCategory.ingredients_are_quantifiable) {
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

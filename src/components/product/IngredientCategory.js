import React, { useEffect } from 'react';
import { Typography } from "@material-ui/core";

import Ingredient from "../cart/Ingredient";
import TranslateField from "../common/TranslateField";
import { COLOR_PRIMARY, COMPONENT_SHOW_DELAY } from "../../constants";

export default function IngredientCategory(props) {
    const ingredients = [];
    const ingredientsSelectedByDefault = [];
    let showDelay = props.showDelay;
    for (let ingredient of props.ingredientCategory.ingredients) {
        ingredients.push(<Ingredient
            onChange={(isSelected) => props.onChange(ingredient, isSelected)}
            onQuantityChange={(quantity) => props.onQuantityChange(ingredient, quantity)}
            showDelay={showDelay}
            ingredient={ingredient}
            isSelected={!! props.defaultChoices.filter(element => element.id === ingredient.id).length}
            isQuantifiable={!! props.ingredientCategory.ingredients_are_quantifiable}
            key={'ingredient_' + ingredient.id}
        />);
        showDelay += COMPONENT_SHOW_DELAY;

        if (ingredient.is_by_default_selected) {
            ingredientsSelectedByDefault.push(ingredient);
        }
    }

    useEffect(() => {
        ingredientsSelectedByDefault.forEach(ingredient => props.onChange(ingredient, true));
    }, []);

    return (
        <div className="p-2 my-2" style={{ backgroundColor: '#f5f6f6', borderRadius: '15px', }}>
            <div className="text-center mx-2" style={{ backgroundColor: COLOR_PRIMARY, borderRadius: '15px', }}>
                <Typography variant="h4" component="h3" color="secondary">
                    <TranslateField value={props.ingredientCategory.name} />
                </Typography>
            </div>
            <div>
                {ingredients}
            </div>
        </div>
        );
}

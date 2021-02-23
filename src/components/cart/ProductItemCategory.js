import React from 'react';
import { Typography } from "@material-ui/core";

import ProductItem from "./ProductItem";
import TranslateField from "../common/TranslateField";
import { COMPONENT_SHOW_DELAY } from "../../constants";

export default function ProductItemCategory(props) {
    const productItems = [];
    let showDelay = props.showDelay;
    for (let productItem of props.productItemCategory.product_items) {
        productItems.push(<ProductItem
            onChange={(isSelected) => props.onChange(productItem, isSelected)}
            onQuantityChange={(quantity) => props.onQuantityChange(productItem, quantity)}
            showDelay={showDelay}
            productItem={productItem}
            isSelected={!! props.defaultChoices.filter(element => element.id === productItem.id).length}
            isQuantifiable={props.productItemCategory.pivot.items_are_quantifiable}
            key={'product_item_' + productItem.id}
        />);
        showDelay += COMPONENT_SHOW_DELAY;
    }

    return (
        <div className="p-2 my-2" style={{ backgroundColor: '#f5f6f6', borderRadius: '15px', }}>
            <div className="w-100 text-center">
                <Typography variant="h6" component="h4" color="primary">
                    <TranslateField value={props.productItemCategory} field="name" />
                </Typography>
            </div>
            <div>
                {productItems}
            </div>
        </div>
        );
}

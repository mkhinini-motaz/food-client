import React from 'react';
import { COMPONENT_SHOW_DELAY } from "../../constants";
import ProductItem from "./ProductItem";
import {Typography} from "@material-ui/core";

export default function ProductItemCategory(props) {
    const productItems = [];
    let showDelay = props.showDelay;
    for (let productItem of props.productItemCategory.product_items) {
console.log('ProductItemCategory : ', props.defaultChoices.includes(productItem.id), ' : ', props.defaultChoices, productItem)
        productItems.push(<ProductItem
            onChange={(isSelected) => props.onChange(productItem.id, isSelected)}
            showDelay={showDelay}
            productItem={productItem}
            isSelected={props.defaultChoices.includes(productItem.id)}
            key={'product_item_' + productItem.id}
        />);
        showDelay += COMPONENT_SHOW_DELAY;
    }

    return (
        <div className="p-2 my-2" style={{ backgroundColor: '#f5f6f6' }}>
            <div className="w-100 text-center">
                <Typography variant="h6" component="h4" color="primary">
                    {props.productItemCategory.name}
                </Typography>
            </div>
            <div>
                {productItems}
            </div>
        </div>
        );
}

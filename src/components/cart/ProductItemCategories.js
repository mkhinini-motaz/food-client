import React from 'react';

import ProductItemCategory from './ProductItemCategory';
import { COMPONENT_SHOW_DELAY } from "../../constants";

export default function ProductItemCategories(props) {
    const [ productsItems, setProductsItems ] = React.useState([]);
    const productItems = [];
    let showDelay = 0;
    for (let productItemCategory of props.productItemCategories || []) {
        productItems.push(<ProductItemCategory
            productItemCategory={productItemCategory}
            showDelay={showDelay}
            onChange={(productItem, isSelected) => {
                if (! isSelected) {
                    const newProductItems = productsItems.filter(element => element.id !== productItem.id);
                    setProductsItems(newProductItems);
                    props.onChange(newProductItems);
                    return
                }

                let newProductItems = productsItems;
                if (productItemCategory.pivot.max_items) {
                    let productItemExistingCount = 0;
                    newProductItems = productsItems.filter(element => {
                        if (element.product_item_category_id !== productItemCategory.id) {
                            return true;
                        }

                        productItemExistingCount++;
                        return productItemExistingCount < productItemCategory.pivot.max_items;
                    });
                }

// TODO: sort product items by productItemCategory order
                newProductItems.push(productItem);
                setProductsItems(newProductItems);
                props.onChange(newProductItems);
            }}
            defaultChoices={props.defaultChoices}
            key={'product_item_category_' + productItemCategory.id}
        />);
        showDelay += COMPONENT_SHOW_DELAY;
    }

    return <div>
        {productItems}
    </div>
}

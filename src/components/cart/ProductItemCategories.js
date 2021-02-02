import React from 'react';

import ProductItemCategory from './ProductItemCategory';
import { COMPONENT_SHOW_DELAY } from "../../constants";

export default function ProductItemCategories(props) {
    const [ productsItems, setProductsItems ] = React.useState([]);
    const productItems = [];
    let showDelay = 0;
    for (let productItemCategory of props.productItemCategories) {
        productItems.push(<ProductItemCategory
            productItemCategory={productItemCategory}
            showDelay={showDelay}
            onChange={(productItemId, isSelected) => {
console.log('product item categories on change : ', {productsItems, productItemId, isSelected})
                setProductsItems([...productsItems, productItemId ]);
                props.onChange([...productsItems, productItemId ]);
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

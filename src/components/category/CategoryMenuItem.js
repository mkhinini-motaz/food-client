import React from 'react';
import { Typography } from "@material-ui/core";
import TranslateField from "../common/TranslateField";
import ProductMenuItem from "../product/ProductMenuItem";

export default function CategoryMenuItem(props) {
    const { category } = props;
    return (
        <div key={'category_' + category.id} className={"px-3 py-2"} style={{ minWidth: '400px' }}>
            <div>
                <Typography variant="h3" component="h3" color="primary" >
                    <TranslateField value={category.name} />
                </Typography>
            </div>
            <div className="px-3">
                {category.products.map(product => <ProductMenuItem product={product}/>)}
            </div>
        </div>
    )
};


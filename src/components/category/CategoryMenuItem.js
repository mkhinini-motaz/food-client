import React from 'react';
import { Button, makeStyles, Typography } from "@material-ui/core";
import TranslateField from "../../components/common/TranslateField";
import ProductMenuItem from "../../components/product/ProductMenuItem";
import {
    BASE_BACKEND_URL,
    BOX_SHADOW_CSS_RULE,
    COLOR_PRIMARY,
    IMAGE_WITH_TEXT_TINT,
    MENU_IMAGE_TINT
} from "../../constants";
import { useSelector } from "react-redux";
import OptionGroupMenuItem from "../product/OptionGroupMenuItem";

export default function CategoryMenuItem(props) {
    const { category, hideOptionGroups } = props;
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);

    const classes = makeStyles({
        name: {
            backgroundColor: COLOR_PRIMARY,
            borderRadius: selectedLangWriteFrom === 'right' ? '0 25px 0 25px' : '25px 0 25px 0',
        },
        media: {
            display: 'flex',
            alignItems: 'center',
            height: '100%',
            background: MENU_IMAGE_TINT + ', url(' + BASE_BACKEND_URL + category.photo + ');',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            borderRadius: '25px',
            justifyContent: 'center',
        },
    })();

    const firstProductOptionGroup = category.products[0]?.option_groups || [];

    return (
        <div key={'category_' + category.id} className={"m-1 px-2 position-relative "} style={props.style || {}}>
            <div className={classes.media} >
                <div className={"py-3 px-4"}>
                    {category.products.map(product => <ProductMenuItem key={'menu_product_' + product.id} product={product}/>)}
                    <div>
                        {hideOptionGroups ? '' : firstProductOptionGroup.map(optionGroup => optionGroup.options_are_billable ?
                            '' :
                            <OptionGroupMenuItem key={'menu_option_group_' + optionGroup.id}  optionGroup={optionGroup} />)
                        }
                    </div>
                </div>
            </div>
        </div>
    )
};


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
    const { category, hideOptionGroups, withDescription } = props;
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);

    const classes = makeStyles({
        name: {
            backgroundColor: COLOR_PRIMARY,
            borderRadius: selectedLangWriteFrom === 'right' ? '0 15px 0 15px' : '15px 0 15px 0',
            textAlign: 'center',
            display: 'inline-block',
            padding: '1rem',
            margin: '-1rem',
        },
        media: {
            height: '100%',
            background: MENU_IMAGE_TINT + ', url(' + BASE_BACKEND_URL + category.photo + ');',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            borderRadius: '25px',
            padding: '1rem',
        },
    })();

    const firstProductOptionGroups = category.products[1]?.option_groups || [];

    return (
        <div key={'category_' + category.id} className={"m-1 px-2 position-relative "} style={props.style || {}}>
            <div className={classes.media} >
                <div className={"text-" + selectedLangWriteFrom}>
                    <div className={classes.name}>
                        <Typography variant="h1" component="span" className="color_white font-weight-bold"  >
                            <TranslateField value={category.name} />
                        </Typography>
                    </div>
                </div>
                <div className={" d-flex flex-column align-items-center justify-content-between py-3 px-4"} style={{ height: '87%' }}>
                    {category.products.map(product =>
                        <ProductMenuItem key={'menu_product_' + product.id} product={product} withDescription={withDescription} />
                    )}
                    <div>
                        {hideOptionGroups ? '' : firstProductOptionGroups.map(optionGroup => optionGroup.options_are_billable ?
                            '' :
                            <OptionGroupMenuItem key={'menu_option_group_' + optionGroup.id}  optionGroup={optionGroup} />)
                        }
                    </div>
                </div>
            </div>
        </div>
    )
};


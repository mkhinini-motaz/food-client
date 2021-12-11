import React from 'react';
import { CardActionArea, makeStyles, Typography } from "@material-ui/core";
import TranslateField from "../../components/common/TranslateField";
import MoneyFormatter from "../../components/common/MoneyFormatter";
import { useSelector } from "react-redux";

export default function ProductMenuItem(props) {
    const { product } = props;
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const flexRowClassName      = ' flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse ' : ' ');

    return (
        <div className={'menu_product_container w-100 d-flex justify-content-between mx-2 ' + flexRowClassName }>
            <div className="d-inline">
                <Typography variant="h1" component="span" className={"color_white font-weight-bold"} >
                    <TranslateField value={product.name} />
                </Typography>
            </div>
            <div className="d-inline">
                <Typography variant="h1" component="span" color="primary" className={"font-weight-bold"} >
                    <MoneyFormatter value={product.price} />
                </Typography>
            </div>
        </div>
    )
};


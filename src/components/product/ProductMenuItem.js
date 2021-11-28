import React from 'react';
import { Typography } from "@material-ui/core";
import TranslateField from "../common/TranslateField";
import MoneyFormatter from "../common/MoneyFormatter";
import { useSelector } from "react-redux";

export default function ProductMenuItem(props) {
    const { product } = props;
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const flexRowClassName      = 'flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse' : '');

    return (
        <div key={'product_' + product.id} className={'d-flex justify-content-between ' + flexRowClassName}>
            <div className="d-inline">
                <Typography variant="h4" component="span" className={"color_white"} >
                    <TranslateField value={product.name} />
                </Typography>
            </div>
            <div className="d-inline">
                <Typography variant="h4" component="span" color="primary" >
                    <MoneyFormatter value={product.price} />
                </Typography>
            </div>
        </div>
    )
};


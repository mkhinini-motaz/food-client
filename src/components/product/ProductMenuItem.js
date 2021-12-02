import React from 'react';
import { CardActionArea, makeStyles, Typography } from "@material-ui/core";
import TranslateField from "../../components/common/TranslateField";
import MoneyFormatter from "../../components/common/MoneyFormatter";
import { useSelector } from "react-redux";
import { BASE_BACKEND_URL, BOX_SHADOW_CSS_RULE, IMAGE_WITH_TEXT_TINT } from "../../constants";

export default function ProductMenuItem(props) {
    const { product } = props;
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const flexRowClassName      = ' flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse ' : ' ');

    return (
        <div key={'product_' + product.id} className={'d-flex my-4 mx-2 ' + flexRowClassName }>
            <div className="d-inline">
                <Typography variant="h3" component="span" className={"color_white font-weight-bold"} >
                    <TranslateField value={product.name} />
                </Typography>
            </div>
            <div> . . . </div>
            <div className="d-inline">
                <Typography variant="h3" component="span" color="primary" className={"font-weight-bold"} >
                    <MoneyFormatter value={product.price} />
                </Typography>
            </div>
        </div>
    )
};


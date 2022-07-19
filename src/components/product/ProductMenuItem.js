import React from 'react';
import { CardActionArea, makeStyles, Typography } from "@material-ui/core";
import TranslateField from "../../components/common/TranslateField";
import MoneyFormatter from "../../components/common/MoneyFormatter";
import { useSelector } from "react-redux";

export default function ProductMenuItem(props) {
    const { product, withDescription } = props;
    const selectedLangWriteFrom        = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const reverseSelectedLangWriteFrom = selectedLangWriteFrom === 'right' ? 'left' : 'right';
    const flexRowClassName             = ' flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse ' : ' ');

    return (
        <div className={' w-100 py-1 '}>
            <div className={'menu_product_container d-flex justify-content-between mx-2 ' + flexRowClassName }>
                <div className="d-inline">
                    <Typography variant="h2" component="span" className={"color_white font-weight-bold white_space_no_wrap line_height_1"} >
                        <TranslateField value={product.name} />
                    </Typography>
                </div>
                {! withDescription ? '' :
                    <div className={'d-inline mx-2 text-' + reverseSelectedLangWriteFrom}>
                        <Typography variant="h4" component="span" className={"color_white font-weight-bold"} >
                            <TranslateField value={product.description} />
                        </Typography>
                    </div>
                }
                <div className="d-inline">
                    <Typography variant="h2" component="span" color="primary" className={"font_edu_qld_beginner font-weight-bold white_space_no_wrap line_height_1"} >
                        <MoneyFormatter value={product.price} hideCurrency />
                    </Typography>
                </div>
            </div>
        </div>
    )
};


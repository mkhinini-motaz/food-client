import React from 'react';
import {
    BASE_BACKEND_URL,
    COLOR_PRIMARY,
    IMAGE_WITH_TEXT_TINT,
    MENU_IMAGE_TINT,
    OPTION_MENU_IMAGE_TINT
} from "../../constants";
import { makeStyles, Typography } from "@material-ui/core";
import TranslateField from "../common/TranslateField";
import MoneyFormatter from "../common/MoneyFormatter";
import { useSelector } from "react-redux";

export default function OptionMenuItem(props) {
    const { option } = props;
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const flexRowClassName      = ' flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse ' : ' ');

    const classes = makeStyles({
        media: {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
            background: OPTION_MENU_IMAGE_TINT + ', url(' + BASE_BACKEND_URL + option.photo + ');',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            borderRadius: '25px',
            padding: '2rem',
        },
    })();

    return (
        <div className={'col-4 text-center my-4 '} >
            <div className={classes.media + flexRowClassName}>
                <div>
                    <div className="">
                        <Typography variant="h2" component="span" className={"color_white font-weight-bold font_size_4_5rem"} >
                            <TranslateField value={option.name} />
                        </Typography>
                    </div>
                    {! option.price ? '' :
                        <Typography variant="h2" component="span" color="primary" className={" font-weight-bold d-inline-flex" + flexRowClassName} >
                            <span>{' + '}</span>
                            <span>{'  '}</span>
                            <MoneyFormatter inline value={option.price} />
                        </Typography>
                    }
                </div>
            </div>
        </div>
    );
};


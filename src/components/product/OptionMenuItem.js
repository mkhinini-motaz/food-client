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

export default function OptionMenuItem(props) {
    const { option } = props;

    const classes = makeStyles({
        media: {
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
            <div className={classes.media}>
                <div className="">
                    <Typography variant="h3" component="span" className={"color_white font-weight-bold"} >
                        <TranslateField value={option.name} />
                    </Typography>
                </div>
                {! option.price ? '' :
                    <div className="">
                        <Typography variant="h3" component="span" color="primary" className={"font-weight-bold"} >
                            {' +'}<MoneyFormatter value={option.price} />
                        </Typography>
                    </div>
                }
            </div>
        </div>
    );
};


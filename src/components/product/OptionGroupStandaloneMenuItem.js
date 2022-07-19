import React from 'react';
import TranslateField from "../common/TranslateField";
import { makeStyles, Typography } from "@material-ui/core";
import { BASE_BACKEND_URL, COLOR_PRIMARY, MENU_IMAGE_TINT } from "../../constants";
import { useSelector } from "react-redux";
import OptionMenuItem from "./OptionMenuItem";

export default function OptionGroupStandaloneMenuItem(props) {
    const { optionGroup } = props;
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const lastIndex = optionGroup.options.length - 1;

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
            padding: '1rem',
            backgroundColor: '#444',
//            background: MENU_IMAGE_TINT + ', url(' + BASE_BACKEND_URL + optionGroup.photo + ');',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            borderRadius: '25px',

        },
    })();

    return (
        <div className={"m-1 px-2 position-relative h-100"}  style={props.style || {}}>
            <div className={classes.media} >
                <div className={"text-" + selectedLangWriteFrom}>
                    <div className={classes.name}>
                        <Typography variant="h2" component="span" className="color_white font-weight-bold "  >
                            <TranslateField value={optionGroup.name} />
                        </Typography>
                    </div>
                </div>

                <div className={"row px-2 "} style={{ height: '89%' }} >
                    {optionGroup.options.map((option, index) =>
                        option.name.fr === 'Sauce fromagère' || option.name.fr === 'Salade grillé' ? '' :
                            <OptionMenuItem key={'menu_option_' + option.id} option={option}/>)
                    }
                </div>
            </div>
        </div>
    );
};


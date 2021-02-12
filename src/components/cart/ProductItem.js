import React from 'react';

import { makeStyles } from "@material-ui/core/styles";
import { Typography, Checkbox } from '@material-ui/core';

import {BASE_BACKEND_URL, COLOR_RED} from "../../constants";
import Grow from "@material-ui/core/Grow/Grow";
import TranslateField from "../common/TranslateField";
import {useSelector} from "react-redux";

const useStyles = makeStyles({
    root: {
        '&:hover': { backgroundColor: 'transparent', },
    },
    icon: {
        borderRadius: 3,
        width: 40,
        height: 40,
        color: COLOR_RED,
        '$root.Mui-focusVisible &': {
            outline: '2px auto rgba(19,124,189,.6)',
            outlineOffset: 2,
        },
    },
});

export default function ProductItem(props) {
    const classes = useStyles();
    const [ isShown, setIsShown ] = React.useState(false);
    setTimeout(() => { setIsShown((previousIsShown) => true); }, 500 + props.showDelay);

    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const writeFromCssRule      = selectedLangWriteFrom === 'right' ? 'flex-row-reverse' : '';

    return (
        <Grow in={isShown}>
            <div className={writeFromCssRule + ' my-2 mx-2 row'}>
                <div className="col-4 mb-2">
                    <img className="w-100 rounded" style={{ height: '130px' }} src={BASE_BACKEND_URL + props.productItem.photo} alt={props.productItem.id} />
                </div>
                <div className="col-7 p-2">
                    <div>
                        <Typography variant="h6" component="h4" color="primary">
                            <TranslateField value={props.productItem} field="name" />
                        </Typography>
                    </div>
                    <div>
                        <TranslateField value={props.productItem} field="description" />
                    </div>
                </div>
                <div className="col-1 px-0">
                    <Checkbox
                        onChange={(event) => props.onChange(event.target.checked)}
                        color="primary"
                        style={{ transform: "scale(1.2)" }}
                        className={classes.root}
                        checked={props.isSelected}
                    />
                </div>
            </div>
        </Grow>
    );
}

import React, { useEffect } from 'react';
import { useSelector } from "react-redux";
import { Collapse, Typography } from '@material-ui/core';

import Translate from "../common/Translate";
import { BOX_SHADOW_CSS_RULE, COMPONENT_SHOW_DELAY } from "../../constants";

export default function EmptyCart(props) {
    const [ isShown, setIsShown ] = React.useState(false);
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const flexRowClassName = 'flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse' : '');

    useEffect(() => {
        setTimeout(() => {
            setIsShown(() => true);
        }, COMPONENT_SHOW_DELAY);
    }, []);
    return (
        <Collapse in={isShown}>
            <div className={props.className  + ' ' + flexRowClassName + ' row mx-0 bg-white my-2 py-2 px-3 border_radius_15'}
                 style={{ boxShadow: BOX_SHADOW_CSS_RULE }}
            >
                <Typography className="text-center w-100 mb-2" variant="h3" component="h1" color="primary" >
                    <Translate value="cart:empty:title" textOnly />
                </Typography>
                <Typography className="mb-2" component="p" variant="body1" color="textPrimary" >
                    <Translate value="cart:empty:description" textOnly />
                </Typography>
            </div>
        </Collapse>
    );
}

import React from 'react';
import {Collapse, Typography} from '@material-ui/core';
import SubmitButton from "../common/form/SubmitButton";
import Translate from "../common/Translate";
import { BOX_SHADOW_CSS_RULE } from "../../constants";
import MoneyFormatter from "../common/MoneyFormatter";
import {useSelector} from "react-redux";

export default function SubmitOrder(props) {
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const [ isShown, setIsShown ] = React.useState(false);
    const flexRowClassName = 'flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse' : '');
    setTimeout(() => { setIsShown((previousIsShown) => true); }, 500 + props.showDelay);

    return (
        <Collapse in={isShown}>
            <div className={props.className + ' bg-white my-2 py-2'} style={{ paddingLeft: '70px', boxShadow: BOX_SHADOW_CSS_RULE }}>
                <Typography
                    component="span"
                    variant="body1"
                    color="textPrimary"
                    className={'d-flex ' + flexRowClassName}
                >
                    <Translate value="form:total:label" />
                </Typography>
                <Typography
                    component="span"
                    variant="body2"
                    color="textPrimary"
                    className={'d-flex ' + flexRowClassName}
                >
                    <MoneyFormatter value={props.value} />
                </Typography>
            </div>
        </Collapse>
    );
}

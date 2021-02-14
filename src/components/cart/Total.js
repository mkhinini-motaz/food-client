import React from 'react';
import {Collapse, Typography} from '@material-ui/core';
import SubmitButton from "../common/form/SubmitButton";
import Translate from "../common/Translate";
import { BOX_SHADOW_CSS_RULE } from "../../constants";
import MoneyFormatter from "../common/MoneyFormatter";
import {useSelector} from "react-redux";

export default function Total(props) {
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const promoCode = useSelector(state => state.CartReducer.promoCode);
    const [ isShown, setIsShown ] = React.useState(false);
    const flexRowClassName = 'flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse' : '');
    setTimeout(() => { setIsShown((previousIsShown) => true); }, 500 + props.showDelay);
console.log({promoCode})
    return (
        <Collapse in={isShown}>
            <div className={props.className + ' bg-white my-2 p-3'} style={{ boxShadow: BOX_SHADOW_CSS_RULE }}>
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

                {! promoCode ? '' :
                    <span>
                        <Typography
                            component="span"
                            variant="body2"
                            color="textSecondary"
                            className={'d-flex ' + flexRowClassName}
                        >
                            - <MoneyFormatter value={promoCode.reduction_amount} />
                        </Typography>
                         <Typography
                             component="span"
                             variant="body2"
                             color="textPrimary"
                             className={'d-flex ' + flexRowClassName}
                         >
                        <MoneyFormatter value={props.value < promoCode.reduction_amount ? 0 : props.value - promoCode.reduction_amount} />
                    </Typography>
                    </span>
                }
            </div>
        </Collapse>
    );
}

import React from 'react';
import { Collapse } from '@material-ui/core';
import { useDispatch, useSelector } from "react-redux";

import SubmitButton from "../common/form/SubmitButton";
import Translate from "../common/Translate";
import { BOX_SHADOW_CSS_RULE, COLOR_PRIMARY } from "../../constants";
import { submitOrder } from "../../store/actions";

export default function SubmitOrder(props) {
    const dispatch = useDispatch();
    const [ isShown, setIsShown ] = React.useState(false);
    const cartReducerData = useSelector(state => state.CartReducer);
    const orderSubmitIsLoading = cartReducerData.orderSubmitIsLoading;

    setTimeout(() => { setIsShown((previousIsShown) => true); }, 500 + props.showDelay);

    return (
        <Collapse in={isShown}>
            <div className={props.className + ' bg-white my-2 py-2'} style={{ boxShadow: BOX_SHADOW_CSS_RULE }}>
                <SubmitButton
                    color={'white'}
                    backgroundColor={COLOR_PRIMARY}
                    label={<Translate value="cart:order:submit" />}
                    isLoading={orderSubmitIsLoading}
                    onClick={() => dispatch(submitOrder(cartReducerData))}
                />
            </div>
        </Collapse>
    );
}

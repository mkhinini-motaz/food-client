import { Collapse } from '@material-ui/core';
import React, { useEffect } from 'react';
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

    useEffect(() => {
        setTimeout(() => { setIsShown(() => true); }, 500 + props.showDelay);
    }, []);

    return (
        <Collapse in={isShown}>
                <SubmitButton
                    color={'white'}
                    backgroundColor={COLOR_PRIMARY}
                    label={<Translate value="cart:order:submit" />}
                    isLoading={orderSubmitIsLoading}
                    onClick={() => dispatch(submitOrder(cartReducerData))}
                />
            <div className={props.className + ' bg-white my-2 py-3 border_radius_15'} style={{ boxShadow: BOX_SHADOW_CSS_RULE }}>
            </div>
        </Collapse>
    );
}

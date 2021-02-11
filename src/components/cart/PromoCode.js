import React from 'react';
import { useSelector, useDispatch } from "react-redux";
import { Collapse } from '@material-ui/core';

import TextField from "../common/form/TextField";
import Translate from "../common/Translate";
import Loader from "../common/Loader";
import { BOX_SHADOW_CSS_RULE } from "../../constants";

export default function PromoCode(props) {
    const dispatch = useDispatch();
    const [ isShown, setIsShown ] = React.useState(false);
    setTimeout(() => { setIsShown((previousIsShown) => true); }, 500 + props.showDelay);
    const promoCodeIsLoading = useSelector(state => state.CartReducer.promoCodeIsLoading);

    return (
        <Collapse in={isShown}>
            <div className={props.className + ' row mx-0 bg-white my-2 py-2 text-left'} style={{ boxShadow: BOX_SHADOW_CSS_RULE }}>
                <div className="col-10" >
                    <TextField
                        name="first_name"
                        required={false}
                        label={<Translate value="cart:promo_code:label" />}
                        onChange={value => console.log('promo code value : ', value)}
                    />
                </div>
                {! promoCodeIsLoading ? '' :
                    <div className="col-2 mt-3">
                        <Loader size={25} />
                    </div>
                }
            </div>
        </Collapse>
    );
}

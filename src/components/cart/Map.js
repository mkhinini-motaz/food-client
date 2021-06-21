import React from 'react';
import { useDispatch, useSelector} from "react-redux";
import { Collapse } from '@material-ui/core';

import { BOX_SHADOW_CSS_RULE } from "../../constants";
import { setCartAddress, showSnackbar } from "../../store/actions";
import GoogleMapField from "../common/form/GoogleMapField";
import { arrayPolygonToObjects, pointNotInPolygon } from "../../utils";

export default function Map(props) {
    const dispatch = useDispatch();
    const [ isShown, setIsShown ] = React.useState(false);
    setTimeout(() => { setIsShown((previousIsShown) => true); }, 500 + props.showDelay);
    let serviceArea = useSelector(state => state.ShopReducer.serviceArea);

    const onChange = address => {
        if (pointNotInPolygon([address.lat, address.lng], serviceArea)) {
            dispatch(showSnackbar({ message: 'cart:location:not_served', severity: 'error' }));
        }
        dispatch(setCartAddress(address));
    };

    return (
        <Collapse in={isShown}>
            <div className={'bg-white my-2 p-2'} style={{ boxShadow: BOX_SHADOW_CSS_RULE }}>
                <GoogleMapField onChange={onChange} height="40vh" polygon={arrayPolygonToObjects(serviceArea)} />
            </div>
        </Collapse>
    );
}

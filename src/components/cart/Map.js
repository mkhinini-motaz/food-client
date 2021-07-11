import React, { useEffect } from 'react';
import { useDispatch, useSelector} from "react-redux";
import { Collapse } from '@material-ui/core';

import { BOX_SHADOW_CSS_RULE } from "../../constants";
import { setCartAddress, showSnackbar } from "../../store/actions";
import GoogleMapField from "../common/form/GoogleMapField";
import { arrayPolygonToObjects } from "../../utils";

export default function Map(props) {
    const dispatch = useDispatch();
    const [ isShown, setIsShown ] = React.useState(false);
    let serviceArea = useSelector(state => state.ShopReducer.serviceArea);

    useEffect(() => {
        setTimeout(() => { setIsShown(() => true); }, 500 + props.showDelay);
    }, []);

    const onChange = address => { dispatch(setCartAddress(address)); };

    return (
        <Collapse in={isShown}>
            <div className={'bg-white my-2 p-2 border_radius_15'} style={{ boxShadow: BOX_SHADOW_CSS_RULE }}>
                <GoogleMapField onChange={onChange} height="40vh" polygon={arrayPolygonToObjects(serviceArea)} />
            </div>
        </Collapse>
    );
}

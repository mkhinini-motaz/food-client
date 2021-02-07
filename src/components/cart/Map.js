import React from 'react';
import { Collapse } from '@material-ui/core';
import { BOX_SHADOW_CSS_RULE } from "../../constants";
import LeafletMapField from "../common/form/LeafletMapField";

export default function Map(props) {
    const [ isShown, setIsShown ] = React.useState(false);
    setTimeout(() => { setIsShown((previousIsShown) => true); }, 500 + props.showDelay);

    return (
        <Collapse in={isShown}>
            <div className={'bg-white my-2 p-2'} style={{ boxShadow: BOX_SHADOW_CSS_RULE }}>
                <LeafletMapField onChange={address => console.log('Cart/Map : ', address)} />
            </div>
        </Collapse>
    );
}

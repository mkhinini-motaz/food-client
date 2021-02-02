import React from 'react';
import { Collapse } from '@material-ui/core';
import { BOX_SHADOW_CSS_RULE } from "../../constants";

export default function DeliveryCost(props) {
    const [ isShown, setIsShown ] = React.useState(false);
    setTimeout(() => { setIsShown((previousIsShown) => true); }, 500 + props.showDelay);

    return (
        <Collapse in={isShown}>
            <div className={props.className + ' bg-white my-2 py-2 text-left'} style={{ paddingLeft: '70px', boxShadow: BOX_SHADOW_CSS_RULE }}>
                2,000 dinar livraison
            </div>
        </Collapse>
    );
}

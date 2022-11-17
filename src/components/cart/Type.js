import React, { useEffect } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { Collapse } from "@material-ui/core";
import {
    BOX_SHADOW_CSS_RULE,
    CLIENT, COLOR_PRIMARY,
    FORM_FIELD_TYPE_RADIO,
    TYPE_DELIVERY,
    TYPE_ON_SITE,
    TYPE_TAKE_AWAY, TYPES
} from "../../constants";
import Translate from "../common/Translate";
import RadioField from "../common/form/RadioField";
import { setOrderType } from "../../store/actions";

export default function Type(props) {
    const dispatch = useDispatch();
    const [ isShown, setIsShown ] = React.useState(false);
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const type = useSelector(state => state.CartReducer.type);
    const flexRowClassName   = ' flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse ' : ' ');

    useEffect(() => {
        const timeoutId = setTimeout(() => { setIsShown(() => true); }, 500 + props.showDelay);
        return () => clearTimeout(timeoutId);
    }, []);

    const styleLabel = (value) => {
        console.log({type, value})
        return <span className={"font-weight-bold"} style={{ color: type === (''+value) ? COLOR_PRIMARY : '', transition: 'color 1.2s ease 0s' }}>
            <Translate value={TYPES[value]}/>
        </span>
    };

    const options = [
        { value: ''+TYPE_DELIVERY, label: styleLabel(TYPE_DELIVERY) },
        { value: ''+TYPE_TAKE_AWAY, label: styleLabel(TYPE_TAKE_AWAY) },
        { value: ''+TYPE_ON_SITE, label: styleLabel(TYPE_ON_SITE) },
    ];

    return (
        <Collapse in={isShown}>
            <div className={props.className + flexRowClassName  + ' bg-white my-2 p-3 border_radius_15'} style={{ boxShadow: BOX_SHADOW_CSS_RULE }}>
                <RadioField name="type"
                            label={<Translate value="order:type" />}
                            options={options}
                            value={type}
                            onChange={(event) => dispatch(setOrderType(event.target.value))}
                />
            </div>
        </Collapse>
    );
};


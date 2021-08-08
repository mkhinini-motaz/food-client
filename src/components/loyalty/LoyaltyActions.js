import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux'
import { List, Typography } from '@material-ui/core';

import Loader from "../common/Loader";
import Translate from "../common/Translate";
import LoyaltyAction from "./LoyaltyAction";
import { fetchLoyaltyActions } from "../../store/actions/loyalty";
import { BOX_SHADOW_CSS_RULE, COMPONENT_SHOW_DELAY } from '../../constants';
import Card from "../common/Card";

export default function LoyaltyActions() {
    const dispatch = useDispatch();
    const loyaltyActions           = useSelector(state => state.LoyaltyReducer.loyaltyActions.data);
    const selectedLangWriteFrom    = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const loyaltyActionsAreLoading = useSelector(state => state.LoyaltyReducer.loyaltyActionsAreLoading);

    const textAlign        = selectedLangWriteFrom === 'right' ? 'text-right' : '';
    const flexRowClassName = 'flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse' : '');

    useEffect(() => dispatch(fetchLoyaltyActions({})) , []);

    if (loyaltyActionsAreLoading) {
        return <LoyaltyActionsWrapper textAlign="text-center" flexRowClassName={flexRowClassName}>
            <Loader size={70} />
        </LoyaltyActionsWrapper>;
    }

    let loyaltyActionsComponents = [];
    let showDelay = 0;
    for (let loyaltyAction of loyaltyActions) {
        loyaltyActionsComponents.push((
            <LoyaltyAction key={'loyalty-action-' + loyaltyAction.id} loyaltyAction={loyaltyAction} showDelay={showDelay} />
        ));
        showDelay += COMPONENT_SHOW_DELAY;
    }

    return (
        <LoyaltyActionsWrapper textAlign={textAlign} flexRowClassName={flexRowClassName}>
            <List>
                {loyaltyActionsComponents}
            </List>
        </LoyaltyActionsWrapper>
    );
}

/**
 *
 * @param props {object}
 * @returns React.Component
 * @constructor
 */
function LoyaltyActionsWrapper(props) {
    return <div className={"col-12 col-sm-6 px-3 px-sm-2 py-2 py-sm-0 w-md-75 w-sm-100 " + props.flexRowClassName}>
        <div className={'bg-white p-4 border_radius_15 ' + props.textAlign} style={{ boxShadow: BOX_SHADOW_CSS_RULE }} >
            <Typography variant="h3" component="h3" color="primary" >
                <Translate value="loyalty:history" textOnly />
            </Typography>
            {props.children}
        </div>
    </div>
}

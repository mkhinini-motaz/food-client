import React from 'react';
import { useDispatch, useSelector } from 'react-redux'
import {Collapse, ListItem, ListItemText, Typography} from '@material-ui/core';
import Translate from "../common/Translate";
import {COLOR_PRIMARY, COLOR_SECONDARY} from "../../constants";
import {formatDateTime} from "../../utils";

export default function LoyaltyAction(props) {
    const [ isShown, setIsShown ] = React.useState(false);
    const { created_at, points_rewarded, type } = props.loyaltyAction;
    setTimeout(() => { setIsShown(() => true); }, 500 + props.showDelay);
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const loyaltyActionCreatedAt = new Date(created_at * 1000);

    const textAlignRule    =  selectedLangWriteFrom === 'right' ? 'text-right' : '';
    const flexRowClassName = 'flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse' : '');
    const pointsMarginRule = selectedLangWriteFrom === 'right' ? 'ml-2' : 'mr-2';

    return (
        <Collapse in={isShown}>
            <ListItem className={flexRowClassName}>
                <div className={'profile_loyalty_points border_radius_30 align-items-center p-2 mb-2 d-inline-flex ' + pointsMarginRule}
                     style={{ backgroundColor: COLOR_PRIMARY }}
                >
                    <Typography variant="h6" component="body1" color="secondary" >
                        {(points_rewarded > 0 ? '+' : '') + points_rewarded}
                    </Typography>
                </div>
                <ListItemText className={textAlignRule}
                    primary={<Translate value={'loyalty_action:type' + type}/>}
                />
                <Typography variant="body2" >
                    {formatDateTime(created_at)}
                </Typography>
            </ListItem>
        </Collapse>
    );
}

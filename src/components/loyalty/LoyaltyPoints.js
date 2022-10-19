import React from 'react';
import { useDispatch, useSelector } from 'react-redux'
import { Chip, Typography } from '@material-ui/core';
import FileCopyIcon from '@material-ui/icons/FileCopy';

import { showSnackbar } from '../../store/actions'
import { COLOR_PRIMARY, BOX_SHADOW_CSS_RULE, COLOR_SECONDARY, } from '../../constants';
import Translate from '../../components/common/Translate';
import Loader from "../common/Loader";

export default function LoyaltyPoints(props) {
    const dispatch = useDispatch();
    const authClient = useSelector(state => state.AuthReducer.authClient);
    const inviteUrl = window.location.origin + '/register?inviteCode=' + authClient.invite_code;
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const loyaltyPointsCount = authClient.loyalty_points_count || 0;
    const clientFetchIsLoading = useSelector(state => state.AuthReducer.clientFetchIsLoading);

    const textAlign                 = selectedLangWriteFrom === 'right' ? 'text-right' : '';
    const flexRowClassName          = 'flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse' : '');
    const inviteUrlMarginX          = selectedLangWriteFrom === 'right' ? 'ml-3' : 'mr-3';
    const loyaltyPointsCountMarginX = selectedLangWriteFrom === 'right' ? 'ml-1' : 'mr-1';

    const copyInviteCodeToClipboard = () => {
        navigator.clipboard.writeText(inviteUrl);
        dispatch(showSnackbar({ title: 'profile:invite_url:copied:title', message: 'profile:invite_url:copied:message' }))
    };

    const content = (
        <div>
            <div className={'profile_loyalty_points bg_gold border_radius_30 align-items-center p-2 d-inline-flex ' + flexRowClassName} >
                <span className={'border_radius_50p font-weight-bold p-1 ' + loyaltyPointsCountMarginX} style={{backgroundColor: COLOR_PRIMARY}} >
                    <Typography className={"color_white"} variant="h5" component="span">
                        {loyaltyPointsCount}
                    </Typography>
                </span>
                <Typography variant="body1" component="span" >
                    <Translate value="profile:loyalty_points" textOnly />
                </Typography>
            </div>
            <div className="mt-2">
                <Typography variant="body1" component="span" color="secondary" align={selectedLangWriteFrom}>
                    <Translate value="profile:invite_url:description" />
                </Typography>
            </div>
            <div className={'mt-2 d-flex align-items-center word_break_break_word ' + flexRowClassName} >
                <span className={inviteUrlMarginX}>
                    {inviteUrl}
                </span>
                <Chip icon={<FileCopyIcon style={{ color: 'white' }} />}
                      label={<span style={{ color: 'white', fontWeight: 'bold' }}><Translate value="common:copy" /></span>}
                      clickable
                      color="primary"
                      onClick={copyInviteCodeToClipboard}
                />
            </div>
        </div>
    );

    return (
        <div className={"px-3 px-sm-2 py-2 py-sm-0 " + flexRowClassName + ' ' + props.className}>
            <div className={'bg-white p-4 border_radius_15 ' + textAlign} style={{ boxShadow: BOX_SHADOW_CSS_RULE }} >
                {clientFetchIsLoading ?
                    <div className="text-center"><Loader size={50}/></div> :
                    content
                }
            </div>
        </div>
    );
}

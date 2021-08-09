import React from 'react';
import { useDispatch, useSelector } from 'react-redux'
import { Chip, Typography } from '@material-ui/core';
import FileCopyIcon from '@material-ui/icons/FileCopy';

import { showSnackbar } from '../../store/actions'
import { COLOR_PRIMARY, BOX_SHADOW_CSS_RULE, COLOR_SECONDARY, SHOP_ID, } from '../../constants';
import Translate from '../../components/common/Translate';

export default function LoyaltyPoints(props) {
    const dispatch = useDispatch();
    const authClient = useSelector(state => state.AuthReducer.authClient);
    const inviteUrl = window.location.origin + '/register/' + authClient.invite_code;
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const shopFromClient = authClient.shops?.filter(shop => shop.id === SHOP_ID).shift();
    const loyaltyPointsCount = shopFromClient?.loyalty_points_count || 0;

    const textAlign                 = selectedLangWriteFrom === 'right' ? 'text-right' : '';
    const flexRowClassName          = 'flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse' : '');
    const inviteUrlMarginX          = selectedLangWriteFrom === 'right' ? 'ml-3' : 'mr-3';
    const loyaltyPointsCountMarginX = selectedLangWriteFrom === 'right' ? 'ml-1' : 'mr-1';

    const copyInviteCodeToClipboard = () => {
        navigator.clipboard.writeText(inviteUrl);
        dispatch(showSnackbar({ title: 'profile:invite_url:copied:title', message: 'profile:invite_url:copied:message' }))
    };

    return (
        <div className={"px-3 px-sm-2 py-2 py-sm-0 " + flexRowClassName + ' ' + props.className}>
            <div className={'bg-white p-4 border_radius_15 ' + textAlign} style={{ boxShadow: BOX_SHADOW_CSS_RULE }} >
                <div>
                    <div className={'profile_loyalty_points border_radius_30 align-items-center p-2 mb-2 d-inline-flex ' + flexRowClassName}
                         style={{ backgroundColor: COLOR_PRIMARY }}
                    >
                        <span className={'border_radius_50p font-weight-bold p-1 ' + loyaltyPointsCountMarginX}
                              style={{ backgroundColor: COLOR_SECONDARY }}
                        >
                            <Typography variant="h6" component="span" color="primary" >
                                {loyaltyPointsCount}
                            </Typography>
                        </span>
                        <Translate value="profile:loyalty_points" />
                    </div>
                </div>
                <div>
                    <div>
                        <Typography variant="body2" component="span" color="secondary" align={selectedLangWriteFrom}>
                            <Translate value="profile:invite_url:description" />
                        </Typography>
                    </div>
                    <div className={'mt-2 d-flex align-items-center word_break_break_word ' + flexRowClassName} >
                        <span className={inviteUrlMarginX}>
                            {inviteUrl}
                        </span>
                        <Chip
                            icon={<FileCopyIcon />}
                            label={<Translate value="common:copy" />}
                            clickable
                            color="primary"
                            onClick={copyInviteCodeToClipboard}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

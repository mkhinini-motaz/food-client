import React from 'react';
import { useDispatch, useSelector } from 'react-redux'
import { Chip, Typography } from '@material-ui/core';
import FileCopyIcon from '@material-ui/icons/FileCopy';

import { showSnackbar, updateClientProfile } from '../../../store/actions'
import { COLOR_PRIMARY, FORM_FIELD_TYPE_PHONE, FORM_FIELD_TYPE_PASSWORD, FORM_FIELD_TYPE_SUBMIT, BOX_SHADOW_CSS_RULE, COLOR_SECONDARY, } from '../../../constants';
import Form from '../../../components/common/form/Form';
import Translate from '../../../components/common/Translate';

export default function Profile () {
    const dispatch = useDispatch();
    const authClient = useSelector(state => state.AuthReducer.authClient);
    const inviteUrl = window.location.origin + '/register/' + authClient.invite_code;
    const clientProfileUpdateIsLoading = useSelector(state => state.AuthReducer.clientProfileUpdateIsLoading);
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);

    const flexRowClassName = 'flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse' : '');
    const textAlign = selectedLangWriteFrom === 'right' ? 'text-right' : '';
    const loyaltyPointsCountMarginX = selectedLangWriteFrom === 'right' ? 'ml-1' : 'mr-1';
    const inviteUrlMarginX = selectedLangWriteFrom === 'right' ? 'ml-3' : 'mr-3';

    const copyInviteCodeToClipboard = () => {
        navigator.clipboard.writeText(inviteUrl);
        dispatch(showSnackbar({ title: 'profile:invite_url:copied:title', message: 'profile:invite_url:copied:message' }))
    };

    const formFieldDescriptions = [
        {
            name: 'first_name',
            label: <Translate value="form:first_name:label" />,
        },
        {
            name: 'last_name',
            label: <Translate value="form:last_name:label" />,
        },
        {
            name: 'phone',
            type: FORM_FIELD_TYPE_PHONE,
            label: <Translate value="form:phone:label" />,
        },
        {
            name: 'password',
            type: FORM_FIELD_TYPE_PASSWORD,
            label: <Translate value="form:password:label" />,
            confirmed: true, // TODO: implement and make confirmation internal in password
            required: false,
        },
        {
            name: 'password_confirmation',
            type: FORM_FIELD_TYPE_PASSWORD,
            label: <Translate value="form:password_confirmation:label" />,
            required: false,
        },
        {
            type: FORM_FIELD_TYPE_SUBMIT,
            label: <Translate value="common:save" />,
            color: 'white',
            backgroundColor: COLOR_PRIMARY,
            isLoading: clientProfileUpdateIsLoading,
        },
    ];

    return (
        <div className={'row p-2 ' + flexRowClassName}>
            <div className="col-12 col-sm-6 px-3 px-sm-2 py-2 py-sm-0 w-md-75 w-sm-100">
                <div className={'bg-white p-4 border_radius_15 ' + textAlign} style={{ boxShadow: BOX_SHADOW_CSS_RULE }} >
                    <div>
                        <div className={'profile_loyalty_points border_radius_30 align-items-center p-2 mb-2 d-inline-flex ' + flexRowClassName}
                             style={{ backgroundColor: COLOR_PRIMARY }}
                        >
                            <span className={'border_radius_50p font-weight-bold p-1 ' + loyaltyPointsCountMarginX}
                                  style={{ backgroundColor: COLOR_SECONDARY }}
                            >
                                <Typography variant="h6" component="span" color="primary" >
                                    {authClient.loyalty_points_count}
                                </Typography>
                            </span>
                            <Translate value="profile:loyalty_points" />
                        </div>
                    </div>
                    <div>
                        <div>
                            <Typography variant="span" component="span" color="secondary" align={selectedLangWriteFrom}>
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

            <div className="col-12 col-sm-6 px-3 px-sm-2 py-3 py-sm-0 w-md-75 w-sm-100">
                <div className={'bg-white text-center p-4 border_radius_15'} style={{ boxShadow: BOX_SHADOW_CSS_RULE }} >
                    <Typography variant="h2" component="h2" color="primary" align={selectedLangWriteFrom}>
                        <Translate value="common:profile" textOnly={true} />
                    </Typography>
                    <Form
                        initialValue={authClient}
                        fieldDescriptions={formFieldDescriptions}
                        onSubmit={formData => dispatch(updateClientProfile(formData))}
                    />
                </div>
            </div>
        </div>
    );
}
